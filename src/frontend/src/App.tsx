import { ThemeProvider } from 'next-themes';
import PlannerPage from './pages/PlannerPage';

export default function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
      <PlannerPage />
    </ThemeProvider>
  );
}
