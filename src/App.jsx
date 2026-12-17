import React, { useState, useMemo, useEffect } from 'react';
import {
  ThemeProvider,
  createTheme,
  CssBaseline,
  Box,
  Typography,
  Card,
  CardContent,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Avatar,
  TextField,
  InputAdornment,
  Chip,
} from '@mui/material';
import {
  CurrencyRupee,
  TrendingUp,
  ShoppingCart,
  People,
  RestartAlt,
  Search,
  FilterList,
  AutoGraph,
  DonutLarge,
  ReceiptLong,
} from '@mui/icons-material';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import './App.css';

const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: '#38bdf8' },
    secondary: { main: '#a855f7' },
    background: {
      default: '#070b14',
      paper: 'rgba(15, 23, 42, 0.72)',
    },
  },
  typography: {
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
  },
  shape: {
    borderRadius: 14,
  },
});

const INITIAL_ORDERS = [
  { id: 'ORD-9041', customer: 'Aarav Sharma', category: 'Electronics', items: 2, amount: 42999, date: '2026-12-10', status: 'Completed' },
  { id: 'ORD-9040', customer: 'Priya Sen', category: 'Fashion', items: 4, amount: 8450, date: '2026-12-10', status: 'Processing' },
  { id: 'ORD-9039', customer: 'Rohan Das', category: 'Home & Living', items: 1, amount: 15200, date: '2026-12-09', status: 'Pending' },
  { id: 'ORD-9038', customer: 'Ananya Roy', category: 'Beauty & Care', items: 5, amount: 4990, date: '2026-12-08', status: 'Completed' },
  { id: 'ORD-9037', customer: 'Vikram Patel', category: 'Sports & Fitness', items: 2, amount: 11800, date: '2026-12-07', status: 'Cancelled' },
  { id: 'ORD-9036', customer: 'Sneha Gupta', category: 'Electronics', items: 1, amount: 64999, date: '2026-12-06', status: 'Completed' },
  { id: 'ORD-9035', customer: 'Kabir Verma', category: 'Fashion', items: 3, amount: 6750, date: '2026-12-05', status: 'Processing' },
  { id: 'ORD-9034', customer: 'Meera Nair', category: 'Home & Living', items: 2, amount: 21400, date: '2026-12-04', status: 'Completed' },
  { id: 'ORD-9033', customer: 'Arjun Bose', category: 'Electronics', items: 3, amount: 31500, date: '2026-11-28', status: 'Completed' },
  { id: 'ORD-9032', customer: 'Ishita Mukherjee', category: 'Beauty & Care', items: 6, amount: 7200, date: '2026-11-25', status: 'Pending' },
  { id: 'ORD-9031', customer: 'Devansh Joshi', category: 'Sports & Fitness', items: 2, amount: 9400, date: '2026-11-21', status: 'Completed' },
  { id: 'ORD-9030', customer: 'Nisha Kulkarni', category: 'Fashion', items: 5, amount: 12990, date: '2026-11-18', status: 'Cancelled' },
  { id: 'ORD-9029', customer: 'Siddharth Rao', category: 'Electronics', items: 1, amount: 52000, date: '2026-11-14', status: 'Completed' },
  { id: 'ORD-9028', customer: 'Pooja Iyer', category: 'Home & Living', items: 4, amount: 18600, date: '2026-11-11', status: 'Processing' },
  { id: 'ORD-9027', customer: 'Karan Malhotra', category: 'Sports & Fitness', items: 3, amount: 14500, date: '2026-10-29', status: 'Completed' },
  { id: 'ORD-9026', customer: 'Ritika Chatterjee', category: 'Fashion', items: 2, amount: 5600, date: '2026-10-22', status: 'Completed' },
  { id: 'ORD-9025', customer: 'Aditya Banerjee', category: 'Electronics', items: 2, amount: 38900, date: '2026-10-15', status: 'Pending' },
  { id: 'ORD-9024', customer: 'Tanvi Deshmukh', category: 'Beauty & Care', items: 4, amount: 6300, date: '2026-10-06', status: 'Completed' },
  { id: 'ORD-9023', customer: 'Nikhil Kapoor', category: 'Home & Living', items: 2, amount: 24999, date: '2026-09-25', status: 'Completed' },
  { id: 'ORD-9022', customer: 'Shreya Ghosh', category: 'Fashion', items: 3, amount: 7800, date: '2026-09-17', status: 'Cancelled' },
  { id: 'ORD-9021', customer: 'Manish Tiwari', category: 'Electronics', items: 1, amount: 29999, date: '2026-09-04', status: 'Completed' },
  { id: 'ORD-9020', customer: 'Divya Menon', category: 'Beauty & Care', items: 5, amount: 8100, date: '2026-08-22', status: 'Processing' },
];

const STATUS_CONFIG = {
  Completed: {
    color: '#10b981',
    bg: 'rgba(16, 185, 129, 0.14)',
    border: 'rgba(16, 185, 129, 0.35)',
  },
  Processing: {
    color: '#38bdf8',
    bg: 'rgba(56, 189, 248, 0.14)',
    border: 'rgba(56, 189, 248, 0.35)',
  },
  Pending: {
    color: '#f59e0b',
    bg: 'rgba(245, 158, 11, 0.14)',
    border: 'rgba(245, 158, 11, 0.35)',
  },
  Cancelled: {
    color: '#f43f5e',
    bg: 'rgba(244, 63, 94, 0.14)',
    border: 'rgba(244, 63, 94, 0.35)',
  },
};

const CATEGORIES = ['All', 'Electronics', 'Fashion', 'Home & Living', 'Beauty & Care', 'Sports & Fitness'];
const STATUSES = ['All', 'Completed', 'Processing', 'Pending', 'Cancelled'];
const DATE_RANGES = [
  { value: 'all', label: 'All Time' },
  { value: '7d', label: 'Last 7 Days' },
  { value: '30d', label: 'Last 30 Days' },
  { value: '90d', label: 'Last 90 Days' },
];

function useAnimatedNumber(target, duration = 650) {
  const [display, setDisplay] = useState(target);

  useEffect(() => {
    let start = null;
    const initial = display;
    const diff = target - initial;
    if (diff === 0) return;

    let frameId;
    const step = (timestamp) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(initial + diff * eased));
      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      }
    };
    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [target]);

  return display;
}

const formatINR = (num) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(num);

export default function App() {
  const [dateRange, setDateRange] = useState('all');
  const [category, setCategory] = useState('All');
  const [status, setStatus] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const referenceDate = new Date('2026-12-10T23:59:59');

  const filteredOrders = useMemo(() => {
    return INITIAL_ORDERS.filter((order) => {
      const orderDate = new Date(order.date);
      const diffDays = (referenceDate - orderDate) / (1000 * 60 * 60 * 24);

      if (dateRange === '7d' && diffDays > 7) return false;
      if (dateRange === '30d' && diffDays > 30) return false;
      if (dateRange === '90d' && diffDays > 90) return false;

      if (category !== 'All' && order.category !== category) return false;
      if (status !== 'All' && order.status !== status) return false;

      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const match =
          order.id.toLowerCase().includes(q) ||
          order.customer.toLowerCase().includes(q) ||
          order.category.toLowerCase().includes(q);
        if (!match) return false;
      }

      return true;
    });
  }, [dateRange, category, status, searchQuery]);

  const metrics = useMemo(() => {
    const totalRevenue = filteredOrders.reduce((sum, o) => sum + o.amount, 0);
    const totalSales = filteredOrders.reduce((sum, o) => sum + o.items, 0);
    const totalOrders = filteredOrders.length;
    const uniqueCustomers = new Set(filteredOrders.map((o) => o.customer)).size;
    return { totalRevenue, totalSales, totalOrders, uniqueCustomers };
  }, [filteredOrders]);

  const animRevenue = useAnimatedNumber(metrics.totalRevenue);
  const animSales = useAnimatedNumber(metrics.totalSales);
  const animOrders = useAnimatedNumber(metrics.totalOrders);
  const animCustomers = useAnimatedNumber(metrics.uniqueCustomers);

  const trendData = useMemo(() => {
    const useDaily = dateRange === '7d' || dateRange === '30d';
    const buckets = {};

    const sorted = [...filteredOrders].sort((a, b) => new Date(a.date) - new Date(b.date));
    sorted.forEach((order) => {
      const d = new Date(order.date);
      const key = useDaily
        ? d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })
        : d.toLocaleDateString('en-IN', { month: 'short', year: '2-digit' });

      if (!buckets[key]) {
        buckets[key] = { period: key, Revenue: 0, SalesUnits: 0 };
      }
      buckets[key].Revenue += order.amount;
      buckets[key].SalesUnits += order.items;
    });

    return Object.values(buckets);
  }, [filteredOrders, dateRange]);

  const pieData = useMemo(() => {
    const counts = { Completed: 0, Processing: 0, Pending: 0, Cancelled: 0 };
    filteredOrders.forEach((o) => {
      if (counts[o.status] !== undefined) counts[o.status] += 1;
    });
    return Object.entries(counts)
      .map(([name, value]) => ({ name, value, color: STATUS_CONFIG[name].color }))
      .filter((item) => item.value > 0);
  }, [filteredOrders]);

  const handleReset = () => {
    setDateRange('all');
    setCategory('All');
    setStatus('All');
    setSearchQuery('');
  };

  const cardStyle = {
    background: 'rgba(15, 23, 42, 0.72)',
    backdropFilter: 'blur(16px)',
    border: '1px solid rgba(148, 163, 184, 0.14)',
    boxShadow: '0 8px 30px rgba(0, 0, 0, 0.35)',
  };

  return (
    <ThemeProvider theme={darkTheme}>
      <CssBaseline />
      <Box className="dashboard-shell">
        <Box sx={{ maxWidth: '1440px', mx: 'auto' }}>
          {/* Header */}
          <Box
            className="animate-fade-up"
            sx={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 2,
              mb: 3.5,
            }}
          >
            <Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 0.5 }}>
                <Typography
                  variant="h4"
                  sx={{
                    fontWeight: 800,
                    letterSpacing: '-0.02em',
                    background: 'linear-gradient(90deg, #f8fafc, #38bdf8, #c084fc)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  OrderPulse Analytics
                </Typography>
                <Chip
                  size="small"
                  label={
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <span className="live-dot" style={{ backgroundColor: '#10b981', color: '#10b981' }} />
                      <span>LIVE</span>
                    </Box>
                  }
                  sx={{
                    bgcolor: 'rgba(16, 185, 129, 0.12)',
                    color: '#34d399',
                    border: '1px solid rgba(16, 185, 129, 0.3)',
                    fontWeight: 700,
                  }}
                />
              </Box>
              <Typography variant="body2" sx={{ color: '#94a3b8' }}>
                Order Management System • Real-Time Revenue, Sales & Fulfillment Insights
              </Typography>
            </Box>

            <Button
              variant="outlined"
              startIcon={<RestartAlt />}
              onClick={handleReset}
              sx={{
                borderColor: 'rgba(148, 163, 184, 0.25)',
                color: '#e2e8f0',
                textTransform: 'none',
                fontWeight: 600,
                px: 2.5,
                '&:hover': {
                  borderColor: '#38bdf8',
                  bgcolor: 'rgba(56, 189, 248, 0.08)',
                },
              }}
            >
              Reset Filters
            </Button>
          </Box>

          {/* Filter Bar */}
          <Card className="animate-fade-up delay-1" sx={{ ...cardStyle, mb: 3.5 }}>
            <CardContent sx={{ p: '18px 22px !important' }}>
              <Box
                sx={{
                  display: 'grid',
                  gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: '1.3fr 1fr 1fr 1fr' },
                  gap: 2,
                  alignItems: 'center',
                }}
              >
                <TextField
                  size="small"
                  placeholder="Search Order ID or Customer..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Search sx={{ color: '#94a3b8', fontSize: 20 }} />
                      </InputAdornment>
                    ),
                  }}
                />

                <FormControl size="small" fullWidth>
                  <InputLabel>Date Range</InputLabel>
                  <Select value={dateRange} label="Date Range" onChange={(e) => setDateRange(e.target.value)}>
                    {DATE_RANGES.map((d) => (
                      <MenuItem key={d.value} value={d.value}>
                        {d.label}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>

                <FormControl size="small" fullWidth>
                  <InputLabel>Category</InputLabel>
                  <Select value={category} label="Category" onChange={(e) => setCategory(e.target.value)}>
                    {CATEGORIES.map((c) => (
                      <MenuItem key={c} value={c}>
                        {c}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>

                <FormControl size="small" fullWidth>
                  <InputLabel>Order Status</InputLabel>
                  <Select value={status} label="Order Status" onChange={(e) => setStatus(e.target.value)}>
                    {STATUSES.map((s) => (
                      <MenuItem key={s} value={s}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <FilterList sx={{ fontSize: 16, color: STATUS_CONFIG[s]?.color || '#94a3b8' }} />
                          <span>{s}</span>
                        </Box>
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Box>
            </CardContent>
          </Card>

          {/* 4 KPI Widgets: Revenue, Sales, Orders, Customers */}
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(4, 1fr)' },
              gap: 2.5,
              mb: 3.5,
            }}
          >
            {[
              {
                title: 'Total Revenue',
                value: formatINR(animRevenue),
                sub: `Avg ${formatINR(metrics.totalOrders ? Math.round(metrics.totalRevenue / metrics.totalOrders) : 0)} / order`,
                icon: <CurrencyRupee />,
                color: '#38bdf8',
                delay: 'delay-1',
              },
              {
                title: 'Total Sales (Units)',
                value: animSales.toLocaleString('en-IN'),
                sub: 'Items sold across filtered orders',
                icon: <TrendingUp />,
                color: '#a855f7',
                delay: 'delay-2',
              },
              {
                title: 'Total Orders',
                value: animOrders.toLocaleString('en-IN'),
                sub: `${filteredOrders.filter((o) => o.status === 'Completed').length} completed orders`,
                icon: <ShoppingCart />,
                color: '#10b981',
                delay: 'delay-3',
              },
              {
                title: 'Active Customers',
                value: animCustomers.toLocaleString('en-IN'),
                sub: 'Unique buyers in selection',
                icon: <People />,
                color: '#f59e0b',
                delay: 'delay-4',
              },
            ].map((kpi) => (
              <Card key={kpi.title} className={`kpi-card animate-fade-up ${kpi.delay} grid-min-fix`} sx={cardStyle}>
                <CardContent sx={{ p: 2.5 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1.5 }}>
                    <Typography variant="body2" sx={{ color: '#94a3b8', fontWeight: 600 }}>
                      {kpi.title}
                    </Typography>
                    <Avatar
                      sx={{
                        width: 40,
                        height: 40,
                        bgcolor: `${kpi.color}20`,
                        color: kpi.color,
                        border: `1px solid ${kpi.color}40`,
                      }}
                    >
                      {kpi.icon}
                    </Avatar>
                  </Box>
                  <Typography variant="h4" sx={{ fontWeight: 800, color: '#f8fafc', mb: 0.5 }}>
                    {kpi.value}
                  </Typography>
                  <Typography variant="caption" sx={{ color: '#64748b' }}>
                    {kpi.sub}
                  </Typography>
                </CardContent>
              </Card>
            ))}
          </Box>

          {/* Charts Row: Line Chart & Pie Chart */}
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', lg: '1.65fr 1fr' },
              gap: 2.5,
              mb: 3.5,
            }}
          >
            {/* Revenue / Sales Trend Line Chart */}
            <Card className="animate-fade-up delay-5 grid-min-fix" sx={cardStyle}>
              <CardContent sx={{ p: 2.5 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                  <AutoGraph sx={{ color: '#38bdf8' }} />
                  <Typography variant="h6" sx={{ fontWeight: 700 }}>
                    Revenue & Sales Trend
                  </Typography>
                </Box>
                <Box sx={{ width: '100%', height: 320 }}>
                  {trendData.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={trendData} margin={{ top: 10, right: 20, left: 10, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.12)" />
                        <XAxis dataKey="period" stroke="#94a3b8" fontSize={12} />
                        <YAxis
                          yAxisId="left"
                          stroke="#38bdf8"
                          fontSize={12}
                          tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`}
                        />
                        <YAxis yAxisId="right" orientation="right" stroke="#a855f7" fontSize={12} />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: '#0f172a',
                            border: '1px solid rgba(148, 163, 184, 0.25)',
                            borderRadius: 10,
                            color: '#f8fafc',
                          }}
                          formatter={(value, name) =>
                            name === 'Revenue' ? [formatINR(value), 'Revenue'] : [value, 'Sales (Units)']
                          }
                        />
                        <Legend />
                        <Line
                          yAxisId="left"
                          type="monotone"
                          dataKey="Revenue"
                          stroke="#38bdf8"
                          strokeWidth={3}
                          dot={{ r: 4, fill: '#38bdf8' }}
                          activeDot={{ r: 7 }}
                        />
                        <Line
                          yAxisId="right"
                          type="monotone"
                          dataKey="SalesUnits"
                          name="Sales (Units)"
                          stroke="#a855f7"
                          strokeWidth={3}
                          dot={{ r: 4, fill: '#a855f7' }}
                          activeDot={{ r: 7 }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  ) : (
                    <Box sx={{ height: '100%', display: 'grid', placeItems: 'center', color: '#64748b' }}>
                      No trend data for current filters
                    </Box>
                  )}
                </Box>
              </CardContent>
            </Card>

            {/* Order Status Pie Chart */}
            <Card className="animate-fade-up delay-6 grid-min-fix" sx={cardStyle}>
              <CardContent sx={{ p: 2.5 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                  <DonutLarge sx={{ color: '#a855f7' }} />
                  <Typography variant="h6" sx={{ fontWeight: 700 }}>
                    Order Status Breakdown
                  </Typography>
                </Box>
                <Box sx={{ width: '100%', height: 320 }}>
                  {pieData.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={pieData}
                          cx="50%"
                          cy="46%"
                          innerRadius={62}
                          outerRadius={98}
                          paddingAngle={5}
                          dataKey="value"
                        >
                          {pieData.map((entry) => (
                            <Cell key={entry.name} fill={entry.color} stroke="rgba(7, 11, 20, 0.8)" strokeWidth={2} />
                          ))}
                        </Pie>
                        <Tooltip
                          contentStyle={{
                            backgroundColor: '#0f172a',
                            border: '1px solid rgba(148, 163, 184, 0.25)',
                            borderRadius: 10,
                            color: '#f8fafc',
                          }}
                        />
                        <Legend verticalAlign="bottom" height={36} />
                      </PieChart>
                    </ResponsiveContainer>
                  ) : (
                    <Box sx={{ height: '100%', display: 'grid', placeItems: 'center', color: '#64748b' }}>
                      No status data for current filters
                    </Box>
                  )}
                </Box>
              </CardContent>
            </Card>
          </Box>

          {/* Recent Orders Widget Table */}
          <Card className="animate-fade-up delay-6" sx={cardStyle}>
            <CardContent sx={{ p: 2.5 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <ReceiptLong sx={{ color: '#10b981' }} />
                  <Typography variant="h6" sx={{ fontWeight: 700 }}>
                    Recent Orders
                  </Typography>
                </Box>
                <Typography variant="caption" sx={{ color: '#94a3b8' }}>
                  Showing {filteredOrders.length} of {INITIAL_ORDERS.length} orders
                </Typography>
              </Box>

              <TableContainer sx={{ maxHeight: 420 }}>
                <Table stickyHeader size="medium">
                  <TableHead>
                    <TableRow>
                      {['Order ID', 'Customer', 'Category', 'Date', 'Units', 'Amount', 'Status'].map((head) => (
                        <TableCell
                          key={head}
                          sx={{
                            bgcolor: '#0f172a',
                            color: '#94a3b8',
                            fontWeight: 700,
                            borderBottom: '1px solid rgba(148, 163, 184, 0.16)',
                          }}
                        >
                          {head}
                        </TableCell>
                      ))}
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {filteredOrders.length > 0 ? (
                      filteredOrders.map((order) => {
                        const st = STATUS_CONFIG[order.status];
                        return (
                          <TableRow
                            key={order.id}
                            hover
                            sx={{
                              '&:hover': { bgcolor: 'rgba(56, 189, 248, 0.05) !important' },
                              '& td': { borderBottom: '1px solid rgba(148, 163, 184, 0.08)' },
                            }}
                          >
                            <TableCell sx={{ fontWeight: 700, color: '#38bdf8' }}>{order.id}</TableCell>
                            <TableCell sx={{ fontWeight: 500, color: '#f1f5f9' }}>{order.customer}</TableCell>
                            <TableCell sx={{ color: '#cbd5e1' }}>{order.category}</TableCell>
                            <TableCell sx={{ color: '#94a3b8' }}>{order.date}</TableCell>
                            <TableCell sx={{ color: '#e2e8f0' }}>{order.items}</TableCell>
                            <TableCell sx={{ fontWeight: 700, color: '#f8fafc' }}>{formatINR(order.amount)}</TableCell>
                            <TableCell>
                              <span
                                className="status-pill"
                                style={{
                                  color: st.color,
                                  backgroundColor: st.bg,
                                  border: `1px solid ${st.border}`,
                                }}
                              >
                                <span
                                  className="status-dot"
                                  style={{ backgroundColor: st.color, color: st.color }}
                                />
                                {order.status}
                              </span>
                            </TableCell>
                          </TableRow>
                        );
                      })
                    ) : (
                      <TableRow>
                        <TableCell colSpan={7} align="center" sx={{ py: 5, color: '#64748b' }}>
                          No orders match your selected filters. Try resetting filters.
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </TableContainer>
            </CardContent>
          </Card>
        </Box>
      </Box>
    </ThemeProvider>
  );
}
