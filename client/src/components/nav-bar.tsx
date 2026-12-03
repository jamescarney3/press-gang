import { useState, type MouseEvent } from 'react';
import {
  AppBar,
  Button,
  IconButton,
  Menu,
  MenuItem,
  Toolbar,
  useMediaQuery,
  useTheme,
  Typography,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import WorkIcon from '@mui/icons-material/Work';
import { Link, NavLink } from 'react-router-dom';

import styles from '~/styles/components/nav-bar.module.css';

// TODO: audit this to decide if the sx prop is the optimal way to dictate styling or whether
// that should be done with a css module
const NavBar = () => {
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('sm'));
  const [menuAnchor, setMenuAnchor] = useState<HTMLElement | null>(null);

  const handleMenuOpen = (event: MouseEvent<HTMLButtonElement>) => {
    setMenuAnchor(event.currentTarget);
  };

  const handleMenuClose = () => {
    setMenuAnchor(null);
  };

  return (
    <AppBar component="nav" aria-label="Main navigation" className={styles.navBar} position="static" enableColorOnDark>
      <Toolbar className={styles.toolbar}>
        <Typography
          variant="h1"
          component={Link}
          to="/"
          sx={{ mr: 'auto', py: 'var(--spacing-8)', color: 'var(--color-fg)' }}
        >
          <WorkIcon sx={{ mr: 'var(--spacing-2)' }} />
          <span>Press Gang</span>
        </Typography>
        {!isSmallScreen && (
          <>
            <Button component={NavLink} to="/job-applications/new" className={styles.desktopLink} color="inherit">
              New Application
            </Button>
            <Button component={NavLink} to="/recruiters" className={styles.desktopLink} color="inherit">
              Recruiters
            </Button>
          </>
        )}
        {isSmallScreen && (
          <>
            <IconButton
              aria-label="Open navigation menu"
              aria-controls={menuAnchor ? 'navigation-menu' : undefined}
              aria-haspopup="true"
              aria-expanded={menuAnchor ? 'true' : undefined}
              className={styles.menuButton}
              color="inherit"
              onClick={handleMenuOpen}
            >
              <MenuIcon />
            </IconButton>
            <Menu id="navigation-menu" anchorEl={menuAnchor} open={Boolean(menuAnchor)} onClose={handleMenuClose}>
              <MenuItem component={NavLink} to="/job-applications/new" onClick={handleMenuClose}>
                New Application
              </MenuItem>
              <MenuItem component={NavLink} to="/recruiters" onClick={handleMenuClose}>
                Recruiters
              </MenuItem>
            </Menu>
          </>
        )}
      </Toolbar>
    </AppBar>
  );
};

export default NavBar;
