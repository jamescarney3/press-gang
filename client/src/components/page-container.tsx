import { Container, Stack } from '@mui/material';
import type { ReactNode } from 'react';

import styles from '~/styles/components/page-container.module.css';

interface PageContainerProps {
  children?: ReactNode;
}

const PageContainer = (props: PageContainerProps) => {
  return (
    <Container component="article" className={styles.container}>
      <Stack spacing={8} sx={{ my: 8 }}>
        {props.children}
      </Stack>
    </Container>
  );
};

export default PageContainer;
