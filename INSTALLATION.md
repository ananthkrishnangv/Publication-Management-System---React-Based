# CSIR-SERC Publication Management System - Installation Guide

This guide provides step-by-step instructions for deploying the Publication Management System on a self-hosted Rocky Linux 9.5 server.

## 1. Server Requirements

-   **Operating System**: Rocky Linux 9.5
-   **Hardware**: 2 CPU Cores, 4GB RAM, 50GB SSD (recommended minimum)
-   **Software**:
    -   Git
    -   Node.js (v18.x or later)
    -   MariaDB (v10.5 or later)
    -   Nginx (for reverse proxy)
    -   PM2 (for process management)

---

## 2. System Preparation

Update your system and install necessary tools like Git and Nginx.

```bash
sudo dnf update -y
sudo dnf install -y git nginx
```

Install Node.js v18:

```bash
sudo dnf module install -y nodejs:18
```

Verify the installation:

```bash
node -v
# Should output v18.x.x
npm -v
```

---

## 3. Database Setup (MariaDB)

1.  **Install MariaDB Server:**
    ```bash
    sudo dnf install -y mariadb-server
    ```

2.  **Start and Enable MariaDB:**
    ```bash
    sudo systemctl start mariadb
    sudo systemctl enable mariadb
    ```

3.  **Secure MariaDB Installation:**
    Run the security script and follow the prompts. It's crucial to set a strong root password.
    ```bash
    sudo mysql_secure_installation
    ```

4.  **Create Database and User:**
    -   Log in to MariaDB as the root user:
        ```bash
        sudo mysql -u root -p
        ```
    -   Generate a secure password. You can use a tool like `openssl rand -base64 16`.
    -   Execute the following SQL commands. A secure password will be randomly generated and displayed during this process.

    ```sql
    -- Generate a secure password (example)
    SET @db_password = 'your-secure-password-here'; -- REPLACE THIS

    -- Create the database
    CREATE DATABASE csir_serc_pms CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

    -- Create the dedicated user 'ictadmin'
    CREATE USER 'ictadmin'@'localhost' IDENTIFIED BY @db_password;

    -- Grant privileges to the user for the new database
    GRANT ALL PRIVILEGES ON csir_serc_pms.* TO 'ictadmin'@'localhost';

    -- Apply the changes
    FLUSH PRIVILEGES;

    -- Display the credentials
    SELECT 'Database Credentials:' AS '---', 'csir_serc_pms' AS 'Database Name', 'ictadmin' AS 'Username', @db_password AS 'Password';

    -- Exit MariaDB
    EXIT;
    ```

    > **IMPORTANT**: Take note of the generated password displayed in the output. Store it securely.

5.  **Create Tables:**
    Log back in as the `ictadmin` user with the generated password.
    ```bash
    mysql -u ictadmin -p csir_serc_pms
    ```
    Paste the following schemas and press Enter:
    ```sql
    -- Publications Table
    CREATE TABLE publications (
        id VARCHAR(20) PRIMARY KEY,
        title TEXT NOT NULL,
        authors JSON NOT NULL,
        publicationType VARCHAR(50) NOT NULL,
        publishedDate DATE NOT NULL,
        status VARCHAR(50) NOT NULL,
        abstract TEXT,
        doi VARCHAR(255),
        journalName VARCHAR(255),
        submittedBy VARCHAR(100),
        aiSummary TEXT,
        aiKeywords JSON,
        filePath VARCHAR(255),
        createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    -- Users Table
    CREATE TABLE users (
        id VARCHAR(50) PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL UNIQUE,
        role ENUM('Author', 'Admin') NOT NULL,
        status ENUM('Active', 'Inactive') NOT NULL DEFAULT 'Active',
        passwordHash VARCHAR(255) NOT NULL,
        createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    EXIT;
    ```

---

## 4. Application Deployment

1.  **Clone the Repository:**
    Clone the application source code into the `/var/www` directory.
    ```bash
    git clone <your-repository-url> /var/www/csir-serc-pms
    cd /var/www/csir-serc-pms
    ```

2.  **Backend Configuration (Hypothetical API):**
    *(This application uses a mock API. For a real backend, follow these steps)*
    -   Navigate to the backend directory (e.g., `cd api`).
    -   Install dependencies: `npm install`
    -   Create a `.env` file from an example: `cp .env.example .env`
    -   Set the environment variables in `.env`:
        ```env
        # Application Port
        PORT=5000
        
        # Database Connection String
        DATABASE_URL="mysql://ictadmin:YourGeneratedSecurePassword@localhost:3306/csir_serc_pms"

        # Gemini API Key for AI features
        API_KEY="your-google-gemini-api-key"

        # SMTP Configuration for Email Notifications
        SMTP_HOST="smtp.example.com"
        SMTP_PORT=587
        SMTP_USER="your-smtp-user"
        SMTP_PASS="your-smtp-password"

        # Telegram Bot Token for Notifications
        TELEGRAM_BOT_TOKEN="your-telegram-bot-token"
        TELEGRAM_CHAT_ID="your-telegram-chat-id"
        ```
    -   Install PM2 to manage the Node.js process:
        ```bash
        sudo npm install -g pm2
        ```
    -   Start the backend server with PM2:
        ```bash
        pm2 start index.js --name "pms-api"
        ```

3.  **Frontend Build:**
    -   Navigate to the frontend's root directory: `cd /var/www/csir-serc-pms`
    -   Install dependencies: `npm install`
    -   Create a production build: `npm run build` (This command may need to be added to `package.json`). The build output will likely be in a `dist` or `build` folder.

---

## 5. Nginx Configuration (Web Server)

Configure Nginx to serve the frontend and act as a reverse proxy for the API.

1.  **Create an Nginx configuration file:**
    ```bash
    sudo nano /etc/nginx/conf.d/csir-serc-pms.conf
    ```

2.  **Add the following configuration:**
    Replace `your_domain.com` with your server's domain or IP address. Adjust the `root` path if your build output is in a different directory (e.g., `dist`).
    ```nginx
    server {
        listen 80;
        server_name your_domain.com;
        root /var/www/csir-serc-pms/build; # Path to your frontend build files
        index index.html;

        location / {
            try_files $uri /index.html;
        }

        # Proxy API requests to the backend server
        location /api/ {
            proxy_pass http://localhost:5000; # The port your backend runs on
            proxy_http_version 1.1;
            proxy_set_header Upgrade $http_upgrade;
            proxy_set_header Connection 'upgrade';
            proxy_set_header Host $host;
            proxy_cache_bypass $http_upgrade;
        }
    }
    ```

3.  **Test and Reload Nginx:**
    ```bash
    sudo nginx -t
    sudo systemctl reload nginx
    ```

---

## 6. Final Steps

-   **Firewall**: Ensure your firewall allows HTTP (port 80) traffic.
    ```bash
    sudo firewall-cmd --permanent --zone=public --add-service=http
    sudo firewall-cmd --reload
    ```
-   **Credentials**:
    -   The default application administrator username is `ictadmin`.
    -   The password for this user should be created via a seeder script or the first-time setup process of the backend application.
    -   The database administrator is also `ictadmin` with the password you generated during setup.

Your application should now be accessible at `http://your_domain.com`.
