import { routes } from '@/routes/routes';
import { useRoutes } from 'react-router';

export const App = () => {
  const content = useRoutes(routes);

  return <>{content}</>;
};
