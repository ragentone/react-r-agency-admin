import { useNavigate } from '@tanstack/react-router';
import { Button } from '@ui/shad-cn/components/button.tsx';
import { ArrowLeft } from 'lucide-react';
import React from 'react';

import { FLOW_ROUTE } from '../const';

/** Back to the flow list (page header). */
export const FlowBack: React.FC = () => {
  const navigate = useNavigate();
  return (
    <Button
      variant="ghost"
      size="icon-md"
      className="border-border/50"
      aria-label="back"
      onClick={() => void navigate({ to: FLOW_ROUTE })}
    >
      <ArrowLeft />
    </Button>
  );
};
