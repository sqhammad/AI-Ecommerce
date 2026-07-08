import { useEffect, useState } from 'react';
import { Box, Container, Typography, Grid, Button, Chip, Skeleton } from '@mui/material';
import { AutoAwesome, LocalShipping, Security, Support } from '@mui/icons-material';
import { Link } from 'react-router-dom';
import { aiAPI } from '../services/api';
import ProductCard from '../components/ProductCard';

const features = [
  { icon: <AutoAwesome />, title: 'AI Recommendations', desc: 'Personalized product suggestions based on your preferences' },
  { icon: <LocalShipping />, title: 'Fast Delivery', desc: 'Free shipping on orders above ₹500' },
  { icon: <Security />, title: 'Secure Payments', desc: 'Razorpay & Stripe powered secure checkout' },
  { icon: <Support />, title: '24/7 AI Assistant', desc: 'Smart chatbot for instant shopping help' },
];

export default function Home() {
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    aiAPI.recommendations()
      .then(({ data }) => setRecommendations(Array.isArray(data) ? data : data.results || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <Box>
      <Box sx={{
        background: 'linear-gradient(135deg, #004E89 0%, #FF6B35 100%)',
        color: 'white', py: 10, textAlign: 'center',
      }}>
        <Container maxWidth="md">
          <Chip label="AI-Powered Shopping" sx={{ mb: 2, bgcolor: 'rgba(255,255,255,0.2)', color: 'white' }} />
          <Typography variant="h3" fontWeight={700} gutterBottom>
            Shop Smarter with AI
          </Typography>
          <Typography variant="h6" sx={{ opacity: 0.9, mb: 4 }}>
            Discover products with natural language search, get personalized recommendations,
            and enjoy a seamless shopping experience.
          </Typography>
          <Button variant="contained" size="large" component={Link} to="/products" sx={{ mr: 2, bgcolor: 'white', color: 'secondary.main', '&:hover': { bgcolor: 'grey.100' } }}>
            Shop Now
          </Button>
          <Button variant="outlined" size="large" component={Link} to="/register" sx={{ borderColor: 'white', color: 'white' }}>
            Create Account
          </Button>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Grid container spacing={3}>
          {features.map((f) => (
            <Grid key={f.title} size={{ xs: 12, sm: 6, md: 3 }}>
              <Box sx={{ textAlign: 'center', p: 3 }}>
                <Box sx={{ color: 'primary.main', mb: 2, '& svg': { fontSize: 40 } }}>{f.icon}</Box>
                <Typography variant="h6" gutterBottom>{f.title}</Typography>
                <Typography color="text.secondary">{f.desc}</Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>

      <Container maxWidth="lg" sx={{ pb: 8 }}>
        <Typography variant="h5" fontWeight={700} gutterBottom sx={{ mb: 3 }}>
          {recommendations[0]?.recommendation_type ? 'Recommended For You' : 'Trending Products'}
        </Typography>
        <Grid container spacing={3}>
          {loading
            ? [...Array(4)].map((_, i) => (
              <Grid key={i} size={{ xs: 12, sm: 6, md: 3 }}><Skeleton variant="rectangular" height={300} sx={{ borderRadius: 2 }} /></Grid>
            ))
            : recommendations.slice(0, 8).map((p) => (
              <Grid key={p.id} size={{ xs: 12, sm: 6, md: 3 }}>
                <ProductCard product={p} />
              </Grid>
            ))}
        </Grid>
      </Container>
    </Box>
  );
}
