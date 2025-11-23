# VDS/VPS Deployment Guide

## For Customers Who Want Full Server Control

**Note:** This option is more technical. Only choose this if:
- You have technical knowledge or a system administrator
- You need full server control
- You have specific security requirements
- Vercel doesn't meet your needs

**Operating System Required:** Linux (Ubuntu 22.04 recommended)

**DO NOT use Windows Server** - Node.js runs better on Linux and costs less.

---

## Server Requirements

### Minimum Specs
- **OS**: Ubuntu 22.04 LTS (recommended) or Ubuntu 20.04 LTS
- **RAM**: 1GB minimum (2GB recommended)
- **CPU**: 1 core minimum (2 cores recommended)
- **Storage**: 25GB SSD
- **Bandwidth**: 1TB/month
- **SSH Access**: Required

### Recommended VPS Providers
- **DigitalOcean**: $6/month (Droplet)
- **Linode**: $5/month (Nanode)
- **Vultr**: $6/month
- **Hetzner**: €4.5/month (very cheap, EU-based)
- **AWS Lightsail**: $5/month
- **Google Cloud**: ~$10/month

---

## Complete Installation Steps

### Step 1: Create VPS

1. **Choose Provider** (e.g., DigitalOcean)
2. **Create Droplet/Server**
   - Select Ubuntu 22.04 LTS
   - Choose plan ($6/month is fine)
   - Select datacenter region (close to your customers)
   - Add SSH key or use password
   - Create server

3. **Note Your Server IP**
   - Example: 123.45.67.89
   - You'll need this for domain configuration

### Step 2: Initial Server Setup

Connect to your server via SSH:

```bash
# From your local computer terminal
ssh root@YOUR_SERVER_IP
```

Update system:
```bash
apt update && apt upgrade -y
```

Create non-root user:
```bash
adduser webadmin
usermod -aG sudo webadmin
su - webadmin
```

### Step 3: Install Node.js

```bash
# Install Node.js 18.x
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Verify installation
node --version  # Should show v18.x.x
npm --version   # Should show 9.x.x
```

### Step 4: Install PM2 (Process Manager)

```bash
sudo npm install -g pm2
```

### Step 5: Install and Configure Nginx

```bash
# Install Nginx
sudo apt install nginx -y

# Allow Nginx through firewall
sudo ufw allow 'Nginx Full'
sudo ufw allow OpenSSH
sudo ufw enable

# Start Nginx
sudo systemctl start nginx
sudo systemctl enable nginx
```

### Step 6: Upload Your Website Files

**Option A: Using Git (Recommended)**

```bash
# Install Git
sudo apt install git -y

# Navigate to web directory
cd /var/www

# Clone your repository
sudo git clone https://github.com/yourusername/your-repo.git
sudo chown -R webadmin:webadmin your-repo
cd your-repo
```

**Option B: Using FTP/SCP**

Upload files using FileZilla or WinSCP to `/var/www/your-website`

### Step 7: Configure Your Website

```bash
# Navigate to project directory
cd /var/www/your-website

# Install dependencies
npm install

# Create environment file
nano .env.local
```

Add this content:
```
JWT_SECRET=your-super-secret-key-change-this
DEFAULT_ADMIN_EMAIL=admin@yourdomain.com
DEFAULT_ADMIN_PASSWORD=YourSecurePassword123!
NEXT_PUBLIC_API_URL=https://yourdomain.com
```

Save and exit (Ctrl+X, Y, Enter)

```bash
# Build the application
npm run build

# Test it works
npm start
```

Visit http://YOUR_SERVER_IP:3000 to verify it works. Then stop it (Ctrl+C).

### Step 8: Configure PM2 to Run Your App

```bash
# Start with PM2
pm2 start npm --name "restaurant-website" -- start

# Save PM2 configuration
pm2 save

# Make PM2 start on system boot
pm2 startup
# Run the command that PM2 shows you

# Check status
pm2 status
pm2 logs restaurant-website
```

### Step 9: Configure Nginx as Reverse Proxy

```bash
# Create Nginx configuration
sudo nano /etc/nginx/sites-available/yourdomain.com
```

Add this configuration (replace yourdomain.com with your actual domain):

```nginx
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }

    # Increase upload size for images
    client_max_body_size 10M;
}
```

Enable the site:
```bash
# Create symbolic link
sudo ln -s /etc/nginx/sites-available/yourdomain.com /etc/nginx/sites-enabled/

# Test Nginx configuration
sudo nginx -t

# If test passes, reload Nginx
sudo systemctl reload nginx
```

### Step 10: Configure Domain DNS

#### At Your Domain Registrar (GoDaddy, Namecheap, etc.)

Add these DNS records:

```
Type: A
Name: @
Value: YOUR_SERVER_IP
TTL: 3600

Type: A
Name: www
Value: YOUR_SERVER_IP
TTL: 3600
```

**Wait 5-10 minutes** for DNS propagation.

Test: Visit http://yourdomain.com (without :3000)

### Step 11: Install SSL Certificate (HTTPS)

```bash
# Install Certbot
sudo apt install certbot python3-certbot-nginx -y

# Get SSL certificate
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com

# Follow the prompts:
# - Enter your email
# - Agree to terms
# - Choose to redirect HTTP to HTTPS (option 2)

# Test automatic renewal
sudo certbot renew --dry-run
```

Your website is now live with HTTPS! 🎉

Visit: https://yourdomain.com

---

## Maintenance Commands

### View Website Logs
```bash
pm2 logs restaurant-website
```

### Restart Website
```bash
pm2 restart restaurant-website
```

### Stop Website
```bash
pm2 stop restaurant-website
```

### Update Website (after code changes)
```bash
cd /var/www/your-website
git pull
npm install
npm run build
pm2 restart restaurant-website
```

### Check Website Status
```bash
pm2 status
```

### Check Server Resources
```bash
free -h           # Memory usage
df -h             # Disk usage
htop              # CPU usage (install: sudo apt install htop)
```

---

## Backup Your Website

### Create Backup Script

```bash
nano ~/backup-website.sh
```

Add this content:
```bash
#!/bin/bash
BACKUP_DIR="/home/webadmin/backups"
PROJECT_DIR="/var/www/your-website"
DATE=$(date +%Y%m%d_%H%M%S)

mkdir -p $BACKUP_DIR

# Backup content and uploads
tar -czf $BACKUP_DIR/website_$DATE.tar.gz \
    $PROJECT_DIR/content.json \
    $PROJECT_DIR/users.json \
    $PROJECT_DIR/public/uploads

# Keep only last 30 days
find $BACKUP_DIR -type f -mtime +30 -delete

echo "Backup completed: website_$DATE.tar.gz"
```

Make it executable:
```bash
chmod +x ~/backup-website.sh
```

Schedule daily backups:
```bash
crontab -e
```

Add this line (runs daily at 2 AM):
```
0 2 * * * /home/webadmin/backup-website.sh
```

### Manual Backup
```bash
~/backup-website.sh
```

### Restore from Backup
```bash
cd /home/webadmin/backups
tar -xzf website_20250101_020000.tar.gz
# Copy files back to project directory
```

---

## Security Best Practices

### 1. Configure Firewall
```bash
sudo ufw status
sudo ufw allow 80/tcp      # HTTP
sudo ufw allow 443/tcp     # HTTPS
sudo ufw allow 22/tcp      # SSH
sudo ufw enable
```

### 2. Disable Root SSH Login
```bash
sudo nano /etc/ssh/sshd_config
```

Find and change:
```
PermitRootLogin no
PasswordAuthentication no  # If using SSH keys
```

Restart SSH:
```bash
sudo systemctl restart sshd
```

### 3. Install Fail2Ban (Prevents brute force attacks)
```bash
sudo apt install fail2ban -y
sudo systemctl start fail2ban
sudo systemctl enable fail2ban
```

### 4. Keep System Updated
```bash
# Run weekly
sudo apt update
sudo apt upgrade -y
sudo apt autoremove -y
```

### 5. Monitor Logs
```bash
# Nginx access logs
sudo tail -f /var/log/nginx/access.log

# Nginx error logs
sudo tail -f /var/log/nginx/error.log

# Application logs
pm2 logs
```

---

## Monitoring

### Setup Basic Monitoring

```bash
# Install monitoring tool
pm2 install pm2-server-monit

# View monitoring dashboard
pm2 monit
```

### Setup Uptime Monitoring (External)

Use free services like:
- UptimeRobot.com (free)
- Freshping.io (free)
- StatusCake.com (free)

Monitor: https://yourdomain.com

---

## Common Issues and Solutions

### Website Won't Start
```bash
# Check logs
pm2 logs restaurant-website

# Check if port 3000 is in use
sudo lsof -i :3000

# Restart
pm2 restart restaurant-website
```

### Nginx 502 Bad Gateway
```bash
# Check if app is running
pm2 status

# Check Nginx logs
sudo tail -f /var/log/nginx/error.log

# Restart everything
pm2 restart restaurant-website
sudo systemctl restart nginx
```

### Out of Disk Space
```bash
# Check disk usage
df -h

# Clean old logs
sudo journalctl --vacuum-time=3d
pm2 flush

# Remove old packages
sudo apt autoremove -y
sudo apt clean
```

### High Memory Usage
```bash
# Check memory
free -h

# Restart app to free memory
pm2 restart restaurant-website
```

### SSL Certificate Issues
```bash
# Renew certificate
sudo certbot renew

# Force renewal
sudo certbot renew --force-renewal
```

---

## Performance Optimization

### Enable Gzip Compression in Nginx

Edit Nginx config:
```bash
sudo nano /etc/nginx/nginx.conf
```

Add/uncomment in http block:
```nginx
gzip on;
gzip_vary on;
gzip_min_length 1024;
gzip_types text/plain text/css text/xml text/javascript application/x-javascript application/xml+rss application/json;
```

Reload Nginx:
```bash
sudo nginx -t && sudo systemctl reload nginx
```

### Enable HTTP/2

In your site config:
```nginx
listen 443 ssl http2;
```

### Cache Static Files

Add to Nginx site config:
```nginx
location ~* \.(jpg|jpeg|png|gif|ico|css|js)$ {
    expires 1y;
    add_header Cache-Control "public, immutable";
}
```

---

## Cost Comparison

### VDS Total Monthly Cost
- **Server**: $5-10/month
- **Domain**: ~$1/month (if paid yearly)
- **Total**: $6-11/month

### Vercel vs VDS

| Feature | Vercel (Free) | VDS ($10/month) |
|---------|---------------|-----------------|
| Setup Time | 5 minutes | 1-2 hours |
| Technical Knowledge | None | Advanced |
| SSL Certificate | Free (Auto) | Free (Manual setup) |
| Global CDN | Included | Not included |
| Automatic Backups | Via Git | Manual setup |
| Server Management | None | Required |
| Scaling | Automatic | Manual |
| Cost | $0 | $10/month |

**Recommendation:** Use Vercel unless you have specific requirements for VDS.

---

## When to Choose VDS Over Vercel

Choose VDS if you:
- ✅ Need full server control
- ✅ Have strict data residency requirements
- ✅ Need to run custom server software
- ✅ Want to host multiple websites on one server
- ✅ Have in-house system administrator
- ✅ Need custom server configurations

Use Vercel if you:
- ✅ Want easy setup and management
- ✅ Don't want to manage servers
- ✅ Want automatic scaling
- ✅ Need global CDN performance
- ✅ Want zero-downtime deployments
- ✅ Prefer lower cost ($0 vs $10/month)

---

## Support Resources

- **DigitalOcean Community**: community.digitalocean.com
- **Ubuntu Documentation**: ubuntu.com/server/docs
- **Nginx Documentation**: nginx.org/en/docs
- **PM2 Documentation**: pm2.keymetrics.io
- **Let's Encrypt**: letsencrypt.org

---

**Your website is now running on your own VDS!** 🎉

Remember: With great power comes great responsibility. You'll need to maintain and update your server regularly.

