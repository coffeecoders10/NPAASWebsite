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
  useScrollTrigger,
  Slide,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";

// Color Variables - Matching example.html design
const colors = {
  primary: "#991B1B", // dark red
  secondary: "#FFFFFF", // white
  accent: "#EF4444", // red for accents
  dark: "#1A202C", // dark background
  light: "#F7FAFC", // light background
  gradientStart: "#991B1B",
  gradientEnd: "#EF4444",
  textDark: "#333333", // dark text color
  textLight: "#FFFFFF", // light text color
  borderColor: "#E0E0E0", // border color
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

  // Animation state for section visibility
  const [visibleSections, setVisibleSections] = React.useState<Set<string>>(new Set());

  // Ref for scroll position tracking
  const containerRef = React.useRef<HTMLDivElement>(null);

  // Handle scroll events for animations
  React.useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;

      const sections = ['about', 'services', 'team', 'testimonials', 'contact'];
      const newVisibleSections = new Set(visibleSections);

      sections.forEach(sectionId => {
        const section = document.getElementById(sectionId);
        if (section) {
          const rect = section.getBoundingClientRect();
          const isVisible = rect.top < window.innerHeight && rect.bottom > 0;

          if (isVisible) {
            newVisibleSections.add(sectionId);
          }
        }
      });

      setVisibleSections(newVisibleSections);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Check if section is visible for animations
  const isSectionVisible = (sectionId: string) => visibleSections.has(sectionId);

  return (
    <Box ref={containerRef} sx={{
      backgroundColor: colors.secondary,
      color: colors.primary,
      overflowX: 'hidden',
      position: 'relative'
    }}>
      {/* PAGE LOAD ANIMATION */}
      <Fade in={true} timeout={1000}>
        <Box sx={{ width: '100%' }}>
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
              About Us
            </Button>
            <Button color="inherit" onClick={() => scrollTo("services")}>
              Services
            </Button>

            {/* Products Dropdown on Hover - Matching example.html */}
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
                          <MenuItem onClick={handleProductsLeave}>Numerical Relays</MenuItem>
                          <MenuItem onClick={handleProductsLeave}>Sample Product 2</MenuItem>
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
              Contact Us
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
          position: 'relative',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            background: `linear-gradient(135deg, ${colors.gradientStart}80, ${colors.gradientEnd}40)`,
            opacity: 0.7,
          }
        }}
      >
        <Box
          sx={{
            transform: "translateY(0px)",
            animation: "fadeInUp 1s ease-out, float 6s ease-in-out infinite",
            backgroundColor: "rgba(0,0,0,0.5)",
            padding: 6,
            borderRadius: 3,
            backdropFilter: "blur(10px)",
            boxShadow: "0 20px 60px rgba(0,0,0,0.3)",
            border: "1px solid rgba(255,255,255,0.1)",
            position: 'relative',
            zIndex: 1,
          }}
        >
          <Typography variant="h2" fontWeight="bold" sx={{
            animation: "fadeIn 1.5s ease-out",
            textShadow: "2px 2px 4px rgba(0,0,0,0.3)"
          }}>
            NPAAS Engineers
          </Typography>
          <Typography variant="h5" sx={{
            mt: 2,
            animation: "fadeIn 2s ease-out",
            textShadow: "1px 1px 2px rgba(0,0,0,0.2)"
          }}>
            Precision. Reliability. Engineering Excellence.
          </Typography>
          <Box sx={{ mt: 3 }}>
            <Button
              variant="contained"
              sx={{
                backgroundColor: colors.accent,
                color: colors.secondary,
                padding: '12px 32px',
                fontSize: '1.1rem',
                fontWeight: 'bold',
                borderRadius: 2,
                animation: "scaleIn 1.8s ease-out",
                transition: "all 0.3s ease",
                '&:hover': {
                  backgroundColor: colors.primary,
                  transform: "translateY(-2px)",
                  boxShadow: "0 8px 20px rgba(0,0,0,0.2)"
                }
              }}
              onClick={() => scrollTo("contact")}
            >
              Get in Touch
            </Button>
          </Box>
        </Box>
      </Box>

      <Container sx={{ textAlign: "center" }}>
        {/* ABOUT US */}
        <Box id="about" sx={{ py: 10 }} className={isSectionVisible('about') ? 'animated-section visible' : 'animated-section'}>
          <Typography variant="h4" fontWeight="bold" gutterBottom sx={{
            animation: isSectionVisible('about') ? "slideInLeft 0.8s ease-out" : "none",
            color: colors.primary,
            position: 'relative',
            '&::after': {
              content: '""',
              position: 'absolute',
              bottom: -10,
              left: '50%',
              transform: 'translateX(-50%)',
              width: 60,
              height: 3,
              background: `linear-gradient(90deg, ${colors.accent}, ${colors.primary})`,
              borderRadius: 2,
            }
          }}>
            About Us
          </Typography>
          <Typography variant="body1" sx={{
            maxWidth: 700,
            margin: "0 auto",
            animation: isSectionVisible('about') ? "fadeIn 1s ease-out" : "none",
            lineHeight: 1.8,
            color: colors.dark
          }}>
            NPAAS ENGINEERS - Business Associates of Ashida Electronics Pvt Ltd.
          </Typography>

          <Box sx={{ mt: 4 }}>
            <Typography variant="h5" fontWeight="bold" sx={{
              animation: isSectionVisible('about') ? "fadeIn 1.2s ease-out" : "none",
              color: colors.primary
            }}>
              Dealerships
            </Typography>

            <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 4, mt: 3 }}>
              <Box sx={{ flex: 1, display: 'flex', justifyContent: 'center' }}>
                <Box sx={{
                  width: 200,
                  height: 200,
                  backgroundColor: colors.light,
                  border: `1px solid ${colors.borderColor}`,
                  borderRadius: 2,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  animation: isSectionVisible('about') ? "fadeIn 1.4s ease-out" : "none"
                }}>
                  <Typography sx={{ color: colors.textDark }}>Ashida Logo</Typography>
                </Box>
              </Box>

              <Box sx={{ flex: 2 }}>
                <Typography variant="h6" fontWeight="bold" sx={{
                  color: colors.primary,
                  textTransform: 'uppercase',
                  animation: isSectionVisible('about') ? "fadeIn 1.5s ease-out" : "none"
                }}>
                  Ashida
                </Typography>
                <Typography variant="body1" sx={{
                  animation: isSectionVisible('about') ? "fadeIn 1.6s ease-out" : "none",
                  color: colors.textDark,
                  lineHeight: 1.8
                }}>
                  Ashida Electronics Pvt Ltd is a leading manufacturer of protection relays and automation solutions.
                </Typography>

                <Box sx={{ mt: 2, display: 'flex', justifyContent: 'center' }}>
                  <Button
                    variant="contained"
                    sx={{
                      backgroundColor: colors.primary,
                      animation: isSectionVisible('about') ? "scaleIn 1.8s ease-out" : "none",
                      padding: '10px 24px',
                      fontWeight: 'bold',
                      borderRadius: 2,
                      transition: "all 0.3s ease",
                      '&:hover': {
                        backgroundColor: colors.accent,
                        transform: "translateY(-2px)",
                        boxShadow: "0 6px 18px rgba(0,0,0,0.15)"
                      }
                    }}
                    href="/certificate.pdf"
                    download
                  >
                    Certificate
                  </Button>
                </Box>
              </Box>
            </Box>
          </Box>
        </Box>

        {/* SERVICES */}
        <Box id="services" sx={{ py: 10 }} className={isSectionVisible('services') ? 'animated-section visible' : 'animated-section'}>
          <Typography variant="h4" fontWeight="bold" gutterBottom sx={{
            animation: isSectionVisible('services') ? "slideInRight 0.8s ease-out" : "none",
            color: colors.primary,
            position: 'relative',
            '&::after': {
              content: '""',
              position: 'absolute',
              bottom: -10,
              left: '50%',
              transform: 'translateX(-50%)',
              width: 60,
              height: 3,
              background: `linear-gradient(90deg, ${colors.accent}, ${colors.primary})`,
              borderRadius: 2,
            }
          }}>
            Services
          </Typography>
          <Typography variant="body1" sx={{
            maxWidth: 800,
            margin: "0 auto 40px auto",
            animation: isSectionVisible('services') ? "fadeIn 1s ease-out" : "none",
            lineHeight: 1.8,
            color: colors.dark
          }}>
            Supply Testing Commissioning of Ashida Electronics Automation Product - Protection Relays, Control and Relay Panels, SAS
          </Typography>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                md: "repeat(3, 1fr)",
              },
              gap: 4,
              mt: 4,
              justifyContent: 'center',
              alignItems: 'center'
            }}
          >
            {[
              { title: "Service A", description: "Description AB" },
              { title: "Service B", description: "Description B" },
              { title: "Service C", description: "Description C" }
            ].map((service, index) => (
                <Card
                  key={index}
                  className="card-hover"
                  sx={{
                    p: 4,
                    borderRadius: 3,
                    transition: "all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
                    cursor: "pointer",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
                    animation: isSectionVisible('services') ? `scaleIn 0.6s ease-out ${index * 0.1}s both` : "none",
                    opacity: isSectionVisible('services') ? 1 : 0,
                    transform: isSectionVisible('services') ? "scale(1)" : "scale(0.8)",
                    willChange: "transform, box-shadow",
                    background: `linear-gradient(135deg, ${colors.secondary}, ${colors.light})`,
                    border: `1px solid ${colors.light}`,
                    textAlign: 'center'
                  }}
                >
                  <CardContent>
                    <Box sx={{
                      width: 60,
                      height: 60,
                      borderRadius: '50%',
                      background: `linear-gradient(135deg, ${colors.accent}, ${colors.primary})`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      margin: '0 auto 16px',
                      color: colors.secondary,
                      fontSize: '1.5rem',
                      fontWeight: 'bold'
                    }}>
                      <Typography variant="h4" sx={{ color: colors.secondary }}>📊</Typography>
                    </Box>
                    <Typography variant="h6" fontWeight="bold" sx={{ color: colors.primary, mb: 2 }}>
                      {service.title}
                    </Typography>
                    <Typography variant="body1" sx={{ color: colors.dark }}>
                      {service.description}
                    </Typography>
                  </CardContent>
                </Card>
              ))}
          </Box>
        </Box>

        {/* TEAM */}
        <Box id="team" sx={{ py: 10 }} className={isSectionVisible('team') ? 'animated-section visible' : 'animated-section'}>
          <Typography variant="h4" fontWeight="bold" gutterBottom sx={{
            animation: isSectionVisible('team') ? "slideInLeft 0.8s ease-out" : "none",
            color: colors.primary,
            position: 'relative',
            '&::after': {
              content: '""',
              position: 'absolute',
              bottom: -10,
              left: '50%',
              transform: 'translateX(-50%)',
              width: 60,
              height: 3,
              background: `linear-gradient(90deg, ${colors.accent}, ${colors.primary})`,
              borderRadius: 2,
            }
          }}>
            Our Team
          </Typography>

          <Card
            className="card-hover"
            sx={{
              p: 4,
              borderRadius: 3,
              maxWidth: 400,
              margin: "20px auto",
              transition: "all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
              boxShadow: "0 6px 18px rgba(0,0,0,0.1)",
              animation: isSectionVisible('team') ? "scaleIn 1s ease-out" : "none",
              willChange: "transform, box-shadow",
              background: `linear-gradient(135deg, ${colors.secondary}, ${colors.light})`,
              border: `1px solid ${colors.light}`
            }}
          >
            <CardContent sx={{ textAlign: 'center' }}>
              <Box sx={{
                width: 100,
                height: 100,
                borderRadius: '50%',
                background: `linear-gradient(135deg, ${colors.accent}, ${colors.primary})`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto',
                color: colors.secondary,
                fontSize: '2rem',
                fontWeight: 'bold',
                mb: 2
              }}>
                PT
              </Box>
              <Typography variant="h5" fontWeight="bold" sx={{ color: colors.primary }}>
                Pravin Talekar
              </Typography>
              <Typography variant="subtitle1" sx={{ color: colors.accent, mb: 2 }}>
                Director
              </Typography>
              <Box sx={{
                display: 'flex',
                justifyContent: 'center',
                gap: 2,
                flexWrap: 'wrap'
              }}>
                <Box sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1,
                  p: 1,
                  backgroundColor: colors.light,
                  borderRadius: 2,
                  border: `1px solid ${colors.accent}`
                }}>
                  <Typography variant="body2" sx={{ color: colors.dark }}>📧</Typography>
                  <Typography variant="body2" sx={{ color: colors.dark }}>pravin@example.com</Typography>
                </Box>
                <Box sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1,
                  p: 1,
                  backgroundColor: colors.light,
                  borderRadius: 2,
                  border: `1px solid ${colors.accent}`
                }}>
                  <Typography variant="body2" sx={{ color: colors.dark }}>📞</Typography>
                  <Typography variant="body2" sx={{ color: colors.dark }}>+1 234-567-8901</Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Box>

        {/* TESTIMONIALS */}
        <Box id="testimonials" sx={{ py: 10 }} className={isSectionVisible('testimonials') ? 'animated-section visible' : 'animated-section'}>
          <Typography variant="h4" fontWeight="bold" gutterBottom sx={{
            animation: isSectionVisible('testimonials') ? "slideInRight 0.8s ease-out" : "none",
            color: colors.primary,
            position: 'relative',
            '&::after': {
              content: '""',
              position: 'absolute',
              bottom: -10,
              left: '50%',
              transform: 'translateX(-50%)',
              width: 60,
              height: 3,
              background: `linear-gradient(90deg, ${colors.accent}, ${colors.primary})`,
              borderRadius: 2,
            }
          }}>
            What Our Clients Say
          </Typography>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                md: "repeat(2, 1fr)",
                lg: "repeat(3, 1fr)",
              },
              gap: 3,
              mt: 4,
            }}
          >
            {[
              {
                name: "John Reynolds",
                title: "Operations Manager, TechIndustries",
                testimonial: "NPAAS Engineers provided exceptional service for our relay system upgrade. Their expertise and attention to detail ensured a seamless transition with minimal downtime.",
              },
              {
                name: "Sarah Mitchell",
                title: "Plant Director, PowerGen Solutions",
                testimonial: "The automation solutions implemented by NPAAS have significantly improved our operational efficiency. Their team's professionalism and technical knowledge are unmatched.",
              },
              {
                name: "Michael Chen",
                title: "Maintenance Supervisor, Industrial Systems Corp",
                testimonial: "We've been working with NPAAS for over 5 years. Their reliability testing services have helped us maintain 99.9% uptime across our critical systems.",
              },
            ].map((testimonial, index) => (
              <Card
                key={index}
                className="card-hover"
                sx={{
                  p: 3,
                  borderRadius: 3,
                  transition: "all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
                  cursor: "pointer",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
                  animation: isSectionVisible('testimonials') ? `scaleIn 0.6s ease-out ${index * 0.1}s both` : "none",
                  opacity: isSectionVisible('testimonials') ? 1 : 0,
                  transform: isSectionVisible('testimonials') ? "scale(1)" : "scale(0.8)",
                  willChange: "transform, box-shadow",
                  background: `linear-gradient(135deg, ${colors.secondary}, ${colors.light})`,
                  border: `1px solid ${colors.light}`,
                  position: 'relative',
                  overflow: 'hidden',
                  '&::before': {
                    content: '"\\201C"',
                    position: 'absolute',
                    top: 10,
                    left: 10,
                    fontSize: '4rem',
                    color: colors.accent,
                    opacity: 0.1,
                    fontWeight: 'bold'
                  }
                }}
              >
                <CardContent>
                  <Typography variant="body1" sx={{
                    fontStyle: "italic",
                    mb: 2,
                    color: colors.dark,
                    position: 'relative',
                    zIndex: 1
                  }}>
                    "{testimonial.testimonial}"
                  </Typography>
                  <Box sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    mt: 2,
                    pt: 2,
                    borderTop: `1px solid ${colors.light}`
                  }}>
                    <Box>
                      <Typography variant="subtitle1" fontWeight="bold" sx={{ color: colors.primary }}>
                        {testimonial.name}
                      </Typography>
                      <Typography variant="body2" sx={{ color: colors.accent }}>
                        {testimonial.title}
                      </Typography>
                    </Box>
                    <Box sx={{
                      width: 40,
                      height: 40,
                      borderRadius: '50%',
                      background: `linear-gradient(135deg, ${colors.accent}, ${colors.primary})`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: colors.secondary,
                      fontWeight: 'bold'
                    }}>
                      {testimonial.name.charAt(0)}
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            ))}
          </Box>
        </Box>

        {/* CONTACT */}
        <Box id="contact" sx={{ py: 10 }} className={isSectionVisible('contact') ? 'animated-section visible' : 'animated-section'}>
          <Typography variant="h4" fontWeight="bold" gutterBottom sx={{
            animation: isSectionVisible('contact') ? "slideInLeft 0.8s ease-out" : "none",
            color: colors.primary,
            position: 'relative',
            '&::after': {
              content: '""',
              position: 'absolute',
              bottom: -10,
              left: '50%',
              transform: 'translateX(-50%)',
              width: 60,
              height: 3,
              background: `linear-gradient(90deg, ${colors.accent}, ${colors.primary})`,
              borderRadius: 2,
            }
          }}>
            Contact
          </Typography>

          <Box sx={{
            maxWidth: 800,
            margin: '0 auto',
            animation: isSectionVisible('contact') ? "fadeIn 1s ease-out" : "none"
          }}>
            <Box sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
              gap: 4,
              mt: 4
            }}>
              <Box sx={{
                p: 3,
                borderRadius: 2,
                background: `linear-gradient(135deg, ${colors.secondary}, ${colors.light})`,
                border: `1px solid ${colors.light}`,
                transition: "all 0.3s ease",
                '&:hover': {
                  transform: "translateY(-4px)",
                  boxShadow: "0 8px 20px rgba(0,0,0,0.1)"
                }
              }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                  <Typography variant="h4" sx={{ color: colors.primary }}>📍</Typography>
                  <Typography variant="h6" fontWeight="bold" sx={{ color: colors.primary }}>
                    Our Address
                  </Typography>
                </Box>
                <Typography variant="body1" sx={{ color: colors.dark }}>
                  B-503, Pruthvi Enclave 2, Opp. Bhor Industries, Borivali (East), Mumbai-400066
                </Typography>
              </Box>

              <Box sx={{
                p: 3,
                borderRadius: 2,
                background: `linear-gradient(135deg, ${colors.secondary}, ${colors.light})`,
                border: `1px solid ${colors.light}`,
                transition: "all 0.3s ease",
                '&:hover': {
                  transform: "translateY(-4px)",
                  boxShadow: "0 8px 20px rgba(0,0,0,0.1)"
                }
              }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                  <Typography variant="h4" sx={{ color: colors.primary }}>✉️</Typography>
                  <Typography variant="h6" fontWeight="bold" sx={{ color: colors.primary }}>
                    Email Us
                  </Typography>
                </Box>
                <Link href="mailto:pravintalekar@npaasengineers.com" sx={{ color: colors.dark, textDecoration: 'none' }}>
                  <Typography variant="body1">
                    pravintalekar@npaasengineers.com
                  </Typography>
                </Link>
              </Box>

              <Box sx={{
                p: 3,
                borderRadius: 2,
                background: `linear-gradient(135deg, ${colors.secondary}, ${colors.light})`,
                border: `1px solid ${colors.light}`,
                transition: "all 0.3s ease",
                '&:hover': {
                  transform: "translateY(-4px)",
                  boxShadow: "0 8px 20px rgba(0,0,0,0.1)"
                }
              }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                  <Typography variant="h4" sx={{ color: colors.primary }}>📞</Typography>
                  <Typography variant="h6" fontWeight="bold" sx={{ color: colors.primary }}>
                    Call Us
                  </Typography>
                </Box>
                <Link href="tel:+919967580544" sx={{ color: colors.dark, textDecoration: 'none' }}>
                  <Typography variant="body1">
                    +91 9967580544
                  </Typography>
                </Link>
              </Box>
            </Box>

            <Box sx={{ mt: 4, display: 'flex', justifyContent: 'center' }}>
              <Button
                variant="contained"
                sx={{
                  backgroundColor: colors.accent,
                  color: colors.secondary,
                  padding: '12px 32px',
                  fontSize: '1.1rem',
                  fontWeight: 'bold',
                  borderRadius: 2,
                  animation: isSectionVisible('contact') ? "scaleIn 1.2s ease-out" : "none",
                  transition: "all 0.3s ease",
                  '&:hover': {
                    backgroundColor: colors.primary,
                    transform: "translateY(-2px)",
                    boxShadow: "0 8px 20px rgba(0,0,0,0.2)"
                  }
                }}
                onClick={() => scrollTo("hero")}
              >
                Back to Top
              </Button>
            </Box>
          </Box>
        </Box>
      </Container>

      {/* FOOTER */}
      <Box
        sx={{
          backgroundColor: colors.primary,
          color: colors.secondary,
          py: 4,
          textAlign: "center",
          mt: 6,
          background: `linear-gradient(135deg, ${colors.primary}, ${colors.dark})`
        }}
      >
        <Container>
          <Box sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 2
          }}>
            <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
              © {new Date().getFullYear()} NPAAS Engineers. All Rights Reserved.
            </Typography>
            <Box sx={{
              display: 'flex',
              gap: 3,
              flexWrap: 'wrap',
              justifyContent: 'center'
            }}>
              <Link href="#" color="inherit" sx={{
                textDecoration: 'none',
                transition: 'all 0.3s ease',
                '&:hover': {
                  color: colors.accent,
                  transform: 'translateY(-2px)'
                }
              }}>
                Privacy Policy
              </Link>
              <Link href="#" color="inherit" sx={{
                textDecoration: 'none',
                transition: 'all 0.3s ease',
                '&:hover': {
                  color: colors.accent,
                  transform: 'translateY(-2px)'
                }
              }}>
                Terms of Service
              </Link>
              <Link href="#" color="inherit" sx={{
                textDecoration: 'none',
                transition: 'all 0.3s ease',
                '&:hover': {
                  color: colors.accent,
                  transform: 'translateY(-2px)'
                }
              }}>
                Sitemap
              </Link>
            </Box>
          </Box>

          <Box sx={{ mt: 2, pt: 2, borderTop: `1px solid ${colors.accent}33` }}>
            <Typography variant="body2">
              Crafted with ❤️ by NPAAS Engineers | Precision Engineering Solutions
            </Typography>
          </Box>
        </Container>
      </Box>

      {/* ANIMATIONS */}
      <style>{`
        @keyframes fadeInUp {
          0% { opacity: 0; transform: translateY(40px); }
          100% { opacity: 1; transform: translateY(0); }
        }

        @keyframes fadeIn {
          0% { opacity: 0; }
          100% { opacity: 1; }
        }

        @keyframes slideInLeft {
          0% { opacity: 0; transform: translateX(-50px); }
          100% { opacity: 1; transform: translateX(0); }
        }

        @keyframes slideInRight {
          0% { opacity: 0; transform: translateX(50px); }
          100% { opacity: 1; transform: translateX(0); }
        }

        @keyframes scaleIn {
          0% { opacity: 0; transform: scale(0.8); }
          100% { opacity: 1; transform: scale(1); }
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }

        .animated-section {
          opacity: 0;
          transform: translateY(20px);
          transition: opacity 0.6s ease-out, transform 0.6s ease-out;
        }

        .animated-section.visible {
          opacity: 1;
          transform: translateY(0);
        }

        .card-hover {
          transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          will-change: transform, box-shadow;
        }

        .card-hover:hover {
          transform: translateY(-8px) scale(1.02);
          box-shadow: 0 12px 24px rgba(0,0,0,0.15) !important;
        }
      `}</style>
        </Box>
      </Fade>
    </Box>
  );
}
