import { useEffect, useState } from 'react';

import { FlowApi } from '../api';
import type { IFlowTrigger } from '../types';

interface IFlowTriggersState {
  triggers: IFlowTrigger[];
  /** False while loading or when the load failed: no "missing" warnings then. */
  loaded: boolean;
}

/** Triggers registered by modules and apps, loaded once per page. */
export const useFlowTriggers = (): IFlowTriggersState => {
  const [state, setState] = useState<IFlowTriggersState>({ triggers: [], loaded: false });
  useEffect(() => {
    void FlowApi.triggers().then(result =>
      setState({ triggers: result.triggers ?? [], loaded: result.success })
    );
  }, []);
  return state;
};
