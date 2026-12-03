# AURELIA Luxury E-Commerce Website

## Project Overview

AURELIA is a full-stack, database-powered luxury e-commerce website developed using Next.js, NeonDB PostgreSQL and Better Auth.

The website provides a public storefront, authenticated customer shopping, secure order management and a protected administrator dashboard.

The project demonstrates database integration, persistent authentication, role-based access control, CRUD operations, server-side authorization and customer-specific data management.

## Project Links

Live Website:
https://aurelia-luxury-store-i5ns.vercel.app

GitHub Repository:
https://github.com/farkhandajabeen882/aurelia-luxury-store

Customer Login:
https://aurelia-luxury-store-i5ns.vercel.app/login

Customer Registration:
https://aurelia-luxury-store-i5ns.vercel.app/register

Admin Login:
https://aurelia-luxury-store-i5ns.vercel.app/admin

## Technologies Used

- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- NeonDB PostgreSQL
- Better Auth
- PostgreSQL Node.js Driver
- REST API Route Handlers
- Lucide React Icons
- Git and GitHub
- Vercel

## User Roles

The application supports three access levels.

### Guest

- Browse the public storefront.
- View product names, descriptions and prices.
- Browse product categories.
- Search available products.
- Access customer registration and login.
- Cannot add products to the shopping bag.
- Cannot place orders.
- Cannot access protected administrative actions.

### Customer

- Register using email and password.
- Sign in and sign out using Better Auth.
- Maintain an authenticated session.
- Add available products to the shopping bag.
- Increase and decrease product quantities.
- Remove products from the shopping bag.
- Review order totals before submitting.
- Complete the demonstration checkout.
- Receive an order confirmation.
- View personal order history.
- Track updated order statuses.
- Cannot access administrator management functions.
- Cannot retrieve another customer's order history.

### Administrator

- Sign in using Better Auth.
- Access a protected administration dashboard.
- View database-powered business information.
- Add new products.
- View existing products.
- Edit product information.
- Archive products.
- Manage product stock.
- View incoming customer orders.
- Review customer and order item details.
- Update order statuses.
- Mark orders as Delivered.
- Sign out securely.

## Authentication and Authorization

The application uses Better Auth for email/password authentication and persistent user sessions.

Better Auth manages authentication-related database records, including users, sessions, accounts and verification records.

New registered users receive the customer role by default.

The role field is not accepted as user-controlled registration input. Administrator privileges must be assigned through an authorised database operation.

Protected API routes verify the authenticated session and required role before allowing restricted actions.

Frontend restrictions improve the user experience, while backend authorization prevents unauthorized access to protected operations.

The previous custom administrator authentication system has been replaced by Better Auth.

## Role-Based Permission Matrix

| Functionality | Guest | Customer | Admin |
|---------------|-------|----------|-------|
| Browse products | Yes | Yes | Yes |
| Customer registration | Yes | No | No |
| Login | Yes | Yes | Yes |
| Logout | No | Yes | Yes |
| Add to shopping bag | No | Yes | No |
| Modify shopping bag | No | Yes | No |
| Place customer order | No | Yes | No |
| View personal orders | No | Yes | No |
| Access admin dashboard | No | No | Yes |
| Add products | No | No | Yes |
| Edit products | No | No | Yes |
| Archive products | No | No | Yes |
| View all customer orders | No | No | Yes |
| Update order status | No | No | Yes |

## Installation and Local Setup

### 1. Clone the Repository

```bash
git clone https://github.com/farkhandajabeen882/aurelia-luxury-store.git
```

### 2. Open the Project Directory

```bash
cd aurelia-luxury-store
```

Open the project directory in Visual Studio Code.

### 3. Install Dependencies

```bash
npm install
```

For Windows PowerShell:

```powershell
npm.cmd install
```

### 4. Configure NeonDB

Create a NeonDB PostgreSQL database.

Copy the database connection string from the Neon dashboard.

Create the authentication and application tables using the SQL setup instructions provided below.

### 5. Configure Environment Variables

Create a file named `.env.local` in the project root.

```env
DATABASE_URL=your_neon_database_connection_string
BETTER_AUTH_SECRET=your_secure_random_secret
BETTER_AUTH_URL=http://localhost:3000
```

Generate a secure authentication secret using:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Use the generated value as BETTER_AUTH_SECRET.

The example values above are placeholders. Actual database credentials and authentication secrets must never be committed to GitHub.

### 6. Run the Development Server

```bash
npm run dev
```

For Windows PowerShell:

```powershell
npm.cmd run dev
```

Open:

http://localhost:3000

### 7. Production Build

```bash
npm run build
```

For Windows PowerShell:

```powershell
npm.cmd run build
```

To start the production build locally:

```bash
npm run start
```

## Environment Variables

| Variable | Description |
|----------|-------------|
| DATABASE_URL | NeonDB PostgreSQL connection string |
| BETTER_AUTH_SECRET | Secure authentication signing secret |
| BETTER_AUTH_URL | Application base URL |

For local development:

```text
BETTER_AUTH_URL=http://localhost:3000
```

For production deployment:

```text
BETTER_AUTH_URL=https://aurelia-luxury-store-i5ns.vercel.app
```

The `.env.local` file is excluded from Git version control.

## Website Routes

| Route | Purpose | Access |
|-------|---------|--------|
| / | Public storefront | Public |
| /register | Customer registration | Public |
| /login | Customer login | Public |
| /logout | User sign-out | Authenticated |
| /checkout | Customer checkout | Customer |
| /my-orders | Personal order history | Customer |
| /admin | Administrator login | Public |
| /admin/dashboard | Administration dashboard | Admin |

## API Routes

| Route | Method | Purpose | Access |
|-------|--------|---------|--------|
| /api/products | GET | Retrieve active products | Public |
| /api/auth/[...all] | GET, POST | Better Auth operations | Authentication dependent |
| /api/orders | POST | Create customer order | Customer |
| /api/my-orders | GET | Retrieve personal orders | Customer |
| /api/admin/products | GET | View products | Admin |
| /api/admin/products | POST | Create product | Admin |
| /api/admin/products | PUT | Update product | Admin |
| /api/admin/products | DELETE | Archive product | Admin |
| /api/admin/orders | GET | Retrieve customer orders | Admin |
| /api/admin/orders | PUT | Update order status | Admin |
| /api/admin/logout | POST | Administrator sign-out | Session operation |

The legacy administrator login endpoint is disabled because authentication is handled through Better Auth.

## Database Architecture

NeonDB PostgreSQL is the primary database.

The application uses authentication tables and business-related tables.

### Authentication Tables

The Better Auth schema includes:

- user
- session
- account
- verification

The user table includes an additional role field to support customer and administrator permissions.

The generated authentication schema is included in:

```text
auth-schema.sql
```

Execute this file in the Neon SQL Editor before creating the application tables for a fresh database.

For an existing database, review the existing authentication tables before executing the schema to avoid duplicate table errors.

## Application Database SQL Schema

The following SQL definitions describe the application database structure.

For a fresh database, execute the statements in the specified order after setting up the Better Auth tables.

### Categories Table

```sql
CREATE TABLE categories (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    slug VARCHAR(120) NOT NULL UNIQUE,
    description TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);
```

### Customers Table

```sql
CREATE TABLE customers (
    id SERIAL PRIMARY KEY,
    full_name VARCHAR(200) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    phone VARCHAR(40),
    created_at TIMESTAMPTZ DEFAULT NOW()
);
```

### Products Table

```sql
CREATE TABLE products (
    id SERIAL PRIMARY KEY,

    category_id INTEGER REFERENCES categories(id)
        ON DELETE SET NULL,

    name VARCHAR(200) NOT NULL,

    slug VARCHAR(220) NOT NULL UNIQUE,

    description TEXT NOT NULL,

    price NUMERIC(10,2) NOT NULL
        CHECK (price >= 0),

    old_price NUMERIC(10,2)
        CHECK (old_price IS NULL OR old_price >= 0),

    image_url TEXT,

    stock_quantity INTEGER NOT NULL DEFAULT 0
        CHECK (stock_quantity >= 0),

    badge VARCHAR(100),

    is_featured BOOLEAN DEFAULT FALSE,

    is_active BOOLEAN DEFAULT TRUE,

    created_at TIMESTAMPTZ DEFAULT NOW(),

    updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

### Orders Table

```sql
CREATE TABLE orders (
    id SERIAL PRIMARY KEY,

    customer_id INTEGER REFERENCES customers(id)
        ON DELETE SET NULL,

    user_id TEXT REFERENCES "user"(id),

    customer_name VARCHAR(200) NOT NULL,

    customer_email VARCHAR(255) NOT NULL,

    shipping_address TEXT,

    total_amount NUMERIC(12,2) NOT NULL DEFAULT 0
        CHECK (total_amount >= 0),

    status VARCHAR(30) NOT NULL DEFAULT 'pending'
        CHECK (status IN (
            'pending',
            'confirmed',
            'processing',
            'shipped',
            'delivered',
            'cancelled'
        )),

    payment_status VARCHAR(30) NOT NULL DEFAULT 'unpaid'
        CHECK (payment_status IN (
            'unpaid',
            'paid',
            'refunded'
        )),

    created_at TIMESTAMPTZ DEFAULT NOW()
);
```

The user_id column connects an order to its authenticated Better Auth user.

For an existing orders table that does not include this column, execute:

```sql
ALTER TABLE orders
ADD COLUMN IF NOT EXISTS user_id TEXT
REFERENCES "user"(id);
```

Existing orders without an authenticated user ID remain legacy records and are not automatically assigned to customer accounts.

### Order Items Table

```sql
CREATE TABLE order_items (
    id SERIAL PRIMARY KEY,

    order_id INTEGER NOT NULL REFERENCES orders(id)
        ON DELETE CASCADE,

    product_id INTEGER REFERENCES products(id)
        ON DELETE SET NULL,

    product_name VARCHAR(200) NOT NULL,

    quantity INTEGER NOT NULL
        CHECK (quantity > 0),

    unit_price NUMERIC(10,2) NOT NULL
        CHECK (unit_price >= 0),

    subtotal NUMERIC(12,2)
        GENERATED ALWAYS AS
        (quantity::numeric * unit_price) STORED
);
```

### Inventory Movements Table

```sql
CREATE TABLE inventory_movements (
    id SERIAL PRIMARY KEY,

    product_id INTEGER NOT NULL REFERENCES products(id)
        ON DELETE CASCADE,

    quantity_change INTEGER NOT NULL,

    reason VARCHAR(200) NOT NULL,

    created_at TIMESTAMPTZ DEFAULT NOW()
);
```

### Initial Product Categories

```sql
INSERT INTO categories (name, slug)
VALUES
    ('Fragrance', 'fragrance'),
    ('Skincare', 'skincare'),
    ('Makeup', 'makeup')
ON CONFLICT (slug) DO NOTHING;
```

## Administrator Account Setup

An administrator account must first be registered through the Better Auth registration process.

After creating the account, an authorised database administrator can assign the admin role through the Neon SQL Editor.

```sql
UPDATE "user"
SET role = 'admin'
WHERE email = 'your-admin-email@example.com';
```

Replace the example email with the registered administrator email.

Do not publish the administrator password or database credentials in the repository.

Sign out and sign in again after assigning the administrator role.

New public registrations receive the customer role automatically.

## Database Operations

The application supports database-backed CRUD operations.

### Create

Administrators can add products.

Authenticated customers can create orders and their associated order item records.

### Read

Guests can retrieve active products.

Customers can retrieve their own order history.

Administrators can retrieve products and customer orders.

### Update

Administrators can update product details, prices, stock quantities and order statuses.

### Delete

Administrators can archive products using soft deletion.

Archived products remain in the database but are excluded from the active public product gallery.

## Customer Shopping Bag

The shopping bag is available to authenticated customers.

Customers can:

- Add products.
- Increase quantities.
- Decrease quantities.
- Remove products.
- Review selected products.
- Calculate the order subtotal.
- Proceed to checkout.

Checkout selections use customer-specific browser storage keys based on the authenticated user ID.

This separates checkout selections when switching between customer accounts during normal application use.

Browser storage is used only for temporary checkout selections and is not the primary application database or an authorization boundary.

Products, customers, authentication records, orders and order items are stored in NeonDB.

## Order Management Workflow

1. A visitor registers a customer account.
2. The customer signs in using Better Auth.
3. The customer browses available products.
4. Products are added to the shopping bag.
5. The customer reviews quantities and prices.
6. The customer proceeds to checkout.
7. The customer completes the required contact and delivery fields.
8. The backend validates the authenticated customer and submitted order.
9. Product prices and available stock are checked against database records.
10. Order and order item records are created in NeonDB.
11. The order receives an initial Pending status.
12. The customer receives an order confirmation.
13. The administrator views the incoming order.
14. The administrator updates the order status.
15. The updated status appears in the customer's personal order history.

## Order Statuses

The administrator can manage the following order statuses:

- Pending
- Processing
- Shipped
- Delivered
- Cancelled

Delivered represents a completed order in this e-commerce implementation.

Updated order statuses are stored in NeonDB.

## Customer Data Isolation

Each authenticated customer can access orders associated with their own Better Auth user ID.

The order history API determines the user identity from the authenticated session rather than accepting a user ID supplied by the browser.

The checkout email is linked to the registered customer account.

The backend checks customer identity before processing order submissions.

A second customer account was used to verify that the first customer's order history was not displayed.

## Input Validation and Error Handling

The application includes:

- Required field validation.
- Email and password authentication.
- Product price validation.
- Stock quantity validation.
- Cart quantity restrictions.
- Empty shopping bag protection.
- Required checkout field validation.
- Unauthorized request handling.
- Invalid order handling.
- Loading indicators.
- Database connection error handling.
- Customer-facing error messages.

## Security Measures

- Better Auth session management.
- Email/password authentication.
- Customer and administrator role separation.
- Protected administrator dashboard.
- Server-side role verification.
- Restricted administrative write operations.
- Customer-specific order retrieval.
- Server-side product price and stock validation.
- Environment-based database credentials.
- Private authentication secrets.
- Git protection for `.env.local`.
- Database constraints for product and order records.

The application does not rely solely on hidden frontend buttons to protect administrative operations.

## Local Testing Results

| Test | Result |
|------|--------|
| Public website access | Passed |
| Database-powered product listing | Passed |
| Customer registration | Passed |
| Customer login | Passed |
| Customer logout | Passed |
| Persistent authentication session | Passed |
| Administrator login | Passed |
| Protected admin dashboard | Passed |
| Customer access to admin dashboard | Blocked |
| Product creation | Passed |
| Product editing | Passed |
| Product archiving | Passed |
| Data persistence after refresh | Passed |
| Guest shopping bag restriction | Passed |
| Authenticated checkout | Passed |
| Order creation | Passed |
| Order confirmation | Passed |
| Order records stored in NeonDB | Passed |
| Admin order status update | Passed |
| Updated customer order history | Passed |
| Guest access to admin products API | Blocked |
| Guest access to admin orders API | Blocked |
| Guest access to personal order history | Blocked |
| Guest order submission | Blocked |
| Unauthorized product creation | Blocked |
| Unauthorized order status update | Blocked |
| Customer access to admin read APIs | Blocked |
| Cross-account order history access | Blocked |
| Customer-specific checkout storage | Implemented |
| Production build | Passed |
| GitHub upload | Passed |
| Vercel deployment | Deployed |

Additional authenticated non-admin write tests should be included in the final permission verification.

## Deployment

The application is deployed using Vercel.

The GitHub repository is connected to the Vercel project.

Production deployments use the following environment variables:

- DATABASE_URL
- BETTER_AUTH_SECRET
- BETTER_AUTH_URL

Environment variable changes require a new deployment.

Production Website:

https://aurelia-luxury-store-i5ns.vercel.app

GitHub Repository:

https://github.com/farkhandajabeen882/aurelia-luxury-store

## Demonstration Guide

The following sequence demonstrates the main application requirements.

### Guest Demonstration

1. Open the public website.
2. Browse the product collection.
3. View product prices and descriptions.
4. Attempt to add a product without signing in.
5. Observe the customer login restriction.

### Customer Demonstration

1. Register or sign in with a customer account.
2. Add a product to the shopping bag.
3. Change the product quantity.
4. Demonstrate the Remove Item option.
5. Review the order total.
6. Proceed to checkout.
7. Submit a demonstration order.
8. View the order confirmation.
9. Open My Orders.

### Administrator Demonstration

1. Sign in with an administrator account.
2. Open the administration dashboard.
3. Add a demonstration product.
4. Edit its details.
5. Refresh to verify database persistence.
6. Archive the demonstration product.
7. View incoming customer orders.
8. Update an order status to Delivered.
9. Verify the updated status from the customer account.

### Permission Demonstration

1. Sign out of the application.
2. Attempt to open a protected administrator API.
3. Observe the unauthorized response.
4. Sign in as a regular customer.
5. Attempt to access the administrator dashboard.
6. Verify that administrative access is restricted.
7. Compare the order history of two customer accounts.

## Assignment Screenshots

The submission evidence should include screenshots of:

- Public storefront.
- Public product collection.
- Customer registration.
- Customer login.
- Authenticated customer shopping bag.
- Customer checkout.
- Order confirmation.
- Customer order history.
- Administrator login.
- Administrator dashboard.
- Product management.
- Administrator order management.
- Unauthorized API response.
- NeonDB database records.
- Successful production deployment.

Screenshots must not expose passwords, authentication secrets, database credentials or session tokens.

## Project Scope

AURELIA is an educational e-commerce demonstration.

The project focuses on full-stack development, database persistence, authentication, authorization and role-based access.

No real payments are processed.

No actual deliveries are arranged.

No payment gateway, email delivery service or commercial transaction processing is required.

The optional additional staff roles are outside the implemented project scope.

## Conclusion

AURELIA demonstrates the implementation of a dynamic full-stack application using Next.js, NeonDB PostgreSQL and Better Auth.

The application combines public product browsing, authenticated customer shopping, database-backed order management, administrator CRUD operations and server-side role-based authorization.

The project provides a practical demonstration of persistent data management, protected application functionality and customer-specific access within a modern web application.