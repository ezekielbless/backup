# Backend Setup Guide

## MongoDB Integration

Your project is now fully integrated with MongoDB. Here's what has been set up:

### Files Created:
- **`.env`** - Environment variables (don't commit to git)
- **`server/index.js`** - Main Express server file
- **`server/config/database.js`** - MongoDB connection configuration
- **`server/models/Product.js`** - Product schema for e-commerce items
- **`server/models/User.js`** - User schema for customer data
- **`server/routes/products.js`** - CRUD endpoints for products
- **`server/routes/users.js`** - CRUD endpoints for users

### Installation Steps:

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   - Your `.env` file is already set up with your MongoDB connection string
   - For production, update your `.env` accordingly

3. **Start the server (Development):**
   ```bash
   npm run server-dev
   ```
   (requires nodemon: `npm install -D nodemon`)

   Or simply run:
   ```bash
   npm run server
   ```

### API Endpoints:

#### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create new product
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product

**Example POST body:**
```json
{
  "title": "Product Name",
  "description": "Product description",
  "price": 99.99,
  "image": "image-url",
  "category": "Category",
  "inStock": true,
  "rating": 4.5
}
```

#### Users
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get single user
- `POST /api/users` - Create new user
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

**Example POST body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+1234567890",
  "address": "123 Main St",
  "city": "New York",
  "country": "USA"
}
```

#### Health Check
- `GET /api/health` - Server health status

### Running Both Frontend and Backend:

**Terminal 1 (Frontend):**
```bash
npm start
```

**Terminal 2 (Backend):**
```bash
npm run server-dev
```

The frontend runs on `http://localhost:3000` and the backend on `http://localhost:5000`.

### MongoDB Collections:

Your MongoDB database will automatically create the following collections:
- `products` - Store product inventory
- `users` - Store customer information

### Next Steps:

1. Connect your React frontend to the backend using `fetch` or `axios`
2. Create services/API utilities in your React components to call these endpoints
3. Add authentication if needed
4. Implement validation and error handling
5. Add more models and routes as needed

### Example Frontend Fetch:

```javascript
// Get all products
fetch('http://localhost:5000/api/products')
  .then(res => res.json())
  .then(data => console.log(data));

// Create a product
fetch('http://localhost:5000/api/products', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    title: 'New Product',
    description: 'Description',
    price: 100,
  })
})
.then(res => res.json())
.then(data => console.log(data));
```

Your system is now ready for full-stack development!
