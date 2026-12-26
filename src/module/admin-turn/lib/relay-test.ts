export type RelayTestError = 'no_turn' | 'auth' | 'unreachable' | 'no_connection' | 'failed';

export interface IRelayTestResult {
  ok: boolean;
  error: RelayTestError | null;
  /** Time until the connection stood. */
  ms: number;
  /** Way there and back over the TURN server. */
  roundTrip: number | null;
}

const hasTurn = (servers: RTCIceServer[]): boolean =>
  servers.some(({ urls }) => [urls].flat().some(url => /^turns?:/i.test(url)));

/**
 * Connects two peers of this browser with each other, only over TURN (`relay`), and sends a
 * message there and back. Shows whether calls work when no direct connection is possible.
 */
export const testRelay = (
  iceServers: RTCIceServer[],
  timeoutMs: number
): Promise<IRelayTestResult> =>
  new Promise(resolve => {
    const start = performance.now();
    const options: RTCConfiguration = { iceServers, iceTransportPolicy: 'relay' };
    let peers: RTCPeerConnection[] = [];
    let relays = 0;
    let refused = false;
    let gathered = 0;
    let connectedMs = 0;
    let sentAt = 0;

    const finish = (error: RelayTestError | null, roundTrip: number | null = null) => {
      clearTimeout(timer);
      peers.forEach(peer => peer.close());
      peers = [];
      resolve({
        ok: !error,
        error,
        ms: connectedMs || Math.round(performance.now() - start),
        roundTrip,
      });
    };
    const reason = (): RelayTestError =>
      relays ? 'no_connection' : refused ? 'auth' : 'unreachable';
    const timer = setTimeout(() => finish(reason()), timeoutMs);

    const link = (from: RTCPeerConnection, to: RTCPeerConnection) => {
      from.onicecandidate = ({ candidate }) => {
        if (!peers.length) return;
        if (candidate?.candidate) {
          relays += 1;
          void to.addIceCandidate(candidate).catch(() => undefined);
        } else if (!candidate && ++gathered === 2 && !relays) {
          finish(reason());
        }
      };
      from.onicecandidateerror = event => {
        // 401: login refused. 701: no answer from the server.
        if (event.errorCode === 401 || event.errorCode === 403) refused = true;
      };
    };

    const run = async () => {
      if (!hasTurn(iceServers)) return finish('no_turn');
      const caller = new RTCPeerConnection(options);
      const callee = new RTCPeerConnection(options);
      peers = [caller, callee];
      link(caller, callee);
      link(callee, caller);
      callee.ondatachannel = ({ channel }) => {
        channel.onmessage = ({ data }) => channel.send(data);
      };
      const channel = caller.createDataChannel('test');
      channel.onopen = () => {
        connectedMs = Math.round(performance.now() - start);
        sentAt = performance.now();
        channel.send('ping');
      };
      channel.onmessage = () => finish(null, Math.round(performance.now() - sentAt));

      await caller.setLocalDescription(await caller.createOffer());
      await callee.setRemoteDescription(caller.localDescription!);
      await callee.setLocalDescription(await callee.createAnswer());
      await caller.setRemoteDescription(callee.localDescription!);
    };
    // No WebRTC, unusable url, … (a rejection after the end changes nothing).
    run().catch(() => finish('failed'));
  });
