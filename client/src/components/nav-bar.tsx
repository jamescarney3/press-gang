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
  Container,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import WorkIcon from '@mui/icons-material/Work';
import { Link, NavLink } from 'react-router-dom';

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
    <AppBar component="nav" aria-label="Main navigation" position="static" enableColorOnDark>
      <Container disableGutters>
        <Toolbar>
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
              <Button component={NavLink} to="/job-applications/new" color="inherit">
                New Application
              </Button>
              <Button component={NavLink} to="/recruiters" color="inherit">
                Recruiters
              </Button>
              <Button component={NavLink} to="/questions" color="inherit">
                Questions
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
                <MenuItem component={NavLink} to="/questions" onClick={handleMenuClose}>
                  Questions
                </MenuItem>
              </Menu>
            </>
          )}
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default NavBar;
