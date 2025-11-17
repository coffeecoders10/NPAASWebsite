"use client";
import React from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  Button,
  Container,
  Card,
  CardContent,
  CardMedia,
  Link,
  Menu,
  MenuItem,
  IconButton,
  Fade,
  Popper,
  Paper,
  Grow,
  ClickAwayListener,
  MenuList,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";

// Color Variables
const colors = {
  primary: "#1E3A8A", // blue
  secondary: "#FFFFFF", // white
};

export default function Page() {
  const [productsAnchor, setProductsAnchor] = React.useState<null | HTMLElement>(null);
  const [openNested, setOpenNested] = React.useState<{ [key: string]: boolean }>({});

  const handleProductsHover = (event: React.MouseEvent<HTMLElement>) => {
    setProductsAnchor(event.currentTarget);
  };
  const handleProductsLeave = () => {
    setProductsAnchor(null);
    setOpenNested({});
  };

  const handleNestedHover = (key: string, value: boolean) => {
    setOpenNested((prev) => ({ ...prev, [key]: value }));
  };

  const scrollTo = (id: string) => {
    const section = document.getElementById(id);
    if (section) section.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <Box sx={{ backgroundColor: colors.secondary, color: colors.primary }}>
      {/* NAVBAR */}
      <AppBar
        position="fixed"
        sx={{
          backgroundColor: colors.primary,
          backdropFilter: "blur(8px)",
          boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
        }}
      >
        <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
          <Typography variant="h6" sx={{ cursor: "pointer" }} onClick={() => scrollTo("hero")}>
            NPAAS Engineers
          </Typography>

          {/* Desktop Menu */}
          <Box sx={{ display: { xs: "none", md: "flex" }, gap: 3 }}>
            <Button color="inherit" onClick={() => scrollTo("hero")}>
              Home
            </Button>
            <Button color="inherit" onClick={() => scrollTo("about")}>
              About
            </Button>
            <Button color="inherit" onClick={() => scrollTo("services")}>
              Services
            </Button>

            {/* Products Dropdown on Hover */}
            <Box
              onMouseEnter={handleProductsHover}
              onMouseLeave={handleProductsLeave}
              sx={{ position: "relative" }}
            >
              <Button color="inherit">Products</Button>
              <Popper
                open={Boolean(productsAnchor)}
                anchorEl={productsAnchor}
                placement="bottom-start"
                transition
                disablePortal={false}
              >
                {({ TransitionProps }) => (
                  <Grow {...TransitionProps} style={{ transformOrigin: "top left" }}>
                    <Paper>
                      <ClickAwayListener onClickAway={handleProductsLeave}>
                        <MenuList autoFocusItem={Boolean(productsAnchor)}>
                          {/* Relays submenu */}
                          <MenuItem
                            onMouseEnter={() => handleNestedHover("relays", true)}
                            onMouseLeave={() => handleNestedHover("relays", false)}
                          >
                            Relays
                            <Box
                              sx={{
                                display: openNested["relays"] ? "block" : "none",
                                position: "absolute",
                                top: 0,
                                left: "100%",
                                backgroundColor: colors.secondary,
                                border: "1px solid #ccc",
                                minWidth: 180,
                              }}
                            >
                              <MenuItem onClick={handleProductsLeave}>Numerical Relays</MenuItem>
                              <MenuItem onClick={handleProductsLeave}>Electromechanical Relays</MenuItem>
                              <MenuItem onClick={handleProductsLeave}>Current & Voltage Relays</MenuItem>
                            </Box>
                          </MenuItem>

                          {/* Automation submenu */}
                          <MenuItem
                            onMouseEnter={() => handleNestedHover("automation", true)}
                            onMouseLeave={() => handleNestedHover("automation", false)}
                          >
                            Automation
                            <Box
                              sx={{
                                display: openNested["automation"] ? "block" : "none",
                                position: "absolute",
                                top: 0,
                                left: "100%",
                                backgroundColor: colors.secondary,
                                border: "1px solid #ccc",
                                minWidth: 180,
                              }}
                            >
                              <MenuItem onClick={handleProductsLeave}>PLC Controllers</MenuItem>
                              <MenuItem onClick={handleProductsLeave}>SCADA Software</MenuItem>
                            </Box>
                          </MenuItem>

                          {/* Accessories submenu */}
                          <MenuItem
                            onMouseEnter={() => handleNestedHover("accessories", true)}
                            onMouseLeave={() => handleNestedHover("accessories", false)}
                          >
                            Accessories
                            <Box
                              sx={{
                                display: openNested["accessories"] ? "block" : "none",
                                position: "absolute",
                                top: 0,
                                left: "100%",
                                backgroundColor: colors.secondary,
                                border: "1px solid #ccc",
                                minWidth: 180,
                              }}
                            >
                              <MenuItem onClick={handleProductsLeave}>Cables</MenuItem>
                              <MenuItem onClick={handleProductsLeave}>Connectors</MenuItem>
                            </Box>
                          </MenuItem>
                        </MenuList>
                      </ClickAwayListener>
                    </Paper>
                  </Grow>
                )}
              </Popper>
            </Box>

            <Button color="inherit" onClick={() => scrollTo("team")}>
              Team
            </Button>
            <Button color="inherit" onClick={() => scrollTo("contact")}>
              Contact
            </Button>
          </Box>

          {/* Mobile Menu Icon */}
          <IconButton sx={{ display: { xs: "block", md: "none" } }} color="inherit">
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </AppBar>

      {/* HERO SECTION WITH PARALLAX */}
      <Box
        id="hero"
        sx={{
          height: "85vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          color: colors.secondary,
          backgroundImage: `url('https://images.unsplash.com/photo-1581090700227-47dc1a58a139?auto=format&fit=crop&w=1950&q=80')`,
          backgroundAttachment: "fixed",
          backgroundPosition: "center",
          backgroundSize: "cover",
          paddingTop: 10,
        }}
      >
        <Box
          sx={{
            transform: "translateY(0px)",
            animation: "fadeInUp 1s ease-out",
            backgroundColor: "rgba(0,0,0,0.4)",
            padding: 4,
            borderRadius: 2,
          }}
        >
          <Typography variant="h2" fontWeight="bold">
            NPAAS Engineers
          </Typography>
          <Typography variant="h5" sx={{ mt: 2 }}>
            Precision. Reliability. Engineering Excellence.
          </Typography>
        </Box>
      </Box>

      <Container sx={{ textAlign: "center" }}>
        {/* ABOUT US */}
        <Box id="about" sx={{ py: 10 }}>
          <Typography variant="h4" fontWeight="bold" gutterBottom>
            About Us
          </Typography>
          <Typography variant="body1" sx={{ maxWidth: 700, margin: "0 auto" }}>
            NPAAS Engineers is a trusted engineering solutions provider
            specializing in advanced relay systems and automation.
          </Typography>

          <Box sx={{ mt: 4 }}>
            <Typography variant="h6" fontWeight="bold">
              Partners:
            </Typography>
            <ul style={{ listStyle: "none", padding: 0 }}>
              <li>Partner A</li>
              <li>Partner B</li>
              <li>Partner C</li>
            </ul>
          </Box>

          <Box sx={{ mt: 3 }}>
            <Button
              variant="contained"
              sx={{ backgroundColor: colors.primary }}
              href="/license.pdf"
              download
            >
              Download License Certificate
            </Button>
          </Box>
        </Box>

        {/* SERVICES */}
        <Box id="services" sx={{ py: 10 }}>
          <Typography variant="h4" fontWeight="bold" gutterBottom>
            Services
          </Typography>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                md: "repeat(4, 1fr)",
              },
              gap: 3,
              mt: 4,
            }}
          >
            {["Relay Testing", "Automation Setup", "Firmware Upgrades", "System Audits"].map(
              (service, index) => (
                <Card
                  key={index}
                  sx={{
                    p: 2,
                    borderRadius: 3,
                    transition: "0.3s",
                    cursor: "pointer",
                    "&:hover": {
                      transform: "translateY(-6px)",
                      boxShadow: "0 8px 30px rgba(0,0,0,0.15)",
                    },
                  }}
                >
                  <CardContent>
                    <Typography variant="h6" fontWeight="bold">
                      {service}
                    </Typography>
                    <Typography mt={1}>High-quality service provided by experts.</Typography>
                  </CardContent>
                </Card>
              )
            )}
          </Box>
        </Box>

        {/* TEAM */}
        <Box id="team" sx={{ py: 10 }}>
          <Typography variant="h4" fontWeight="bold" gutterBottom>
            Our Team
          </Typography>

          <Card
            sx={{
              p: 3,
              borderRadius: 3,
              maxWidth: 400,
              margin: "0 auto",
              transition: "0.3s",
              "&:hover": { boxShadow: "0 8px 25px rgba(0,0,0,0.2)" },
            }}
          >
            <Typography variant="h6">Pravin Talekar</Typography>
            <Typography variant="body2">Director</Typography>
            <Typography mt={1}>Email: pravin@example.com</Typography>
            <Typography>Phone: +1 234-567-8901</Typography>
          </Card>
        </Box>

        {/* CONTACT */}
        <Box id="contact" sx={{ py: 10 }}>
          <Typography variant="h4" fontWeight="bold" gutterBottom>
            Contact Us
          </Typography>
          <Typography>Address: 123 Engineering Lane, Technology City</Typography>
          <Typography>Email: info@npaasengineers.com</Typography>
          <Typography>Phone: +1 987-654-3210</Typography>
        </Box>
      </Container>

      {/* FOOTER */}
      <Box
        sx={{
          backgroundColor: colors.primary,
          color: colors.secondary,
          py: 3,
          textAlign: "center",
        }}
      >
        <Typography>© {new Date().getFullYear()} NPAAS Engineers. All Rights Reserved.</Typography>
      </Box>

      {/* ANIMATIONS */}
      <style>{`
        @keyframes fadeInUp {
          0% { opacity: 0; transform: translateY(40px); }
          100% { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </Box>
  );
}
