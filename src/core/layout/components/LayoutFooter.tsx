import { PluginSlot } from '@core/plugin';

/** Plugin slots below the page. Empty without plugins: pages bring their own fixed footer. */
export const LayoutFooter = () => {
  return (
    <div className={'flex flex-col w-full'}>
      <PluginSlot name={'footer_before.widget'} scope={'admin'} />
      <div className={'flex w-full justify-center'}>
        <PluginSlot name={'footer_left.widget'} scope={'admin'} />
        <PluginSlot name={'footer_right.widget'} scope={'admin'} />
      </div>
      <PluginSlot name={'footer_after.widget'} scope={'admin'} />
    </div>
  );
};
