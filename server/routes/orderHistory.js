module.exports = function registerOrderHistory(app, { verifyFirebaseToken, supabase }) {
  // ========================================
  // ROUTE: GET /api/orders
  // Fetches order history for the authenticated user
  // ========================================
  app.get('/api/orders', verifyFirebaseToken, async (req, res) => {
    try {
      const { data: orders, error } = await supabase
        .from('orders')
        .select(`
        *,
        order_items (*)
      `)
        .eq('user_id', req.user.uid)
        .order('created_at', { ascending: false });

      if (error) {
        return res.status(500).json({ error: 'DB_ERROR: Failed to fetch orders' });
      }

      res.json({ orders });

    } catch (error) {
      res.status(500).json({ error: 'SERVER_ERROR: Could not fetch orders' });
    }
  });
};
