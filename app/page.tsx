import { DataTableManager } from '@/app/components/DataTableManager';
import { Container } from '@mui/material';

export default function Home() {
  return (
    <main>
      <Container maxWidth="xl"> {/* Use a wide container */}
        <DataTableManager />
      </Container>
    </main>
  );
}