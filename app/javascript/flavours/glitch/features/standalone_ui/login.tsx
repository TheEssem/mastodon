import { useEffect } from 'react';

import { useAppHistory } from 'flavours/glitch/components/router';
import { useIdentity } from 'flavours/glitch/identity_context';
import { standalone } from 'flavours/glitch/initial_state';

import { authorize } from './auth';

const StandaloneLogin: React.FC = () => {
  const history = useAppHistory();
  const { signedIn } = useIdentity();

  useEffect(() => {
    if (signedIn || !standalone) {
      history.push('/', { focusTarget: false });
    } else {
      void authorize();
    }
  }, [signedIn, history]);

  return null;
};

// eslint-disable-next-line import/no-default-export
export default StandaloneLogin;
