import { CmsContainer } from '@core/cms';
import { CorePage } from '@core/page/CorePage.tsx';
import { PluginSlot } from '@core/plugin';

const PageIndex = () => {
  return (
    // The feed runs edge to edge: the content brings its own padding.
    <CorePage flush={true} width={620}>
      <CmsContainer name={'page-index'}>
        <PluginSlot
          name="home.widget"
          scope="admin"
          className="border-b border-border/50 px-4 py-3"
        />
      </CmsContainer>
    </CorePage>
  );
};

export { PageIndex };
