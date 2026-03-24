// ─── DEVELOPER LIGHTWEIGHT DOCKER IMAGES ────────────────────────────────────

export interface DockerImage {
  name: string;
  tag: string;
  size: string;
  pullCmd: string;
  runCmd: string;
  composeSnippet: string;
  notes: string;
  official: boolean;
  recommended: boolean;
}

export interface DockerCategory {
  id: string;
  title: string;
  icon: string;
  color: string;
  images: DockerImage[];
}

export const dockerCategories: DockerCategory[] = [
  {
    id: "databases",
    title: "Databases",
    icon: "🗄️",
    color: "#3b82f6",
    images: [
      {
        name: "MySQL",
        tag: "mysql:8.0",
        size: "~590MB",
        pullCmd: "docker pull mysql:8.0",
        runCmd: `docker run -d \\
  --name mysql \\
  --network dev-net \\
  --user 1000:1000 \\
  -e MYSQL_ROOT_PASSWORD=root \\
  -e MYSQL_DATABASE=devdb \\
  -e MYSQL_USER=vikash \\
  -e MYSQL_PASSWORD=vikash123 \\
  -p 3306:3306 \\
  -v mysql-data:/var/lib/mysql \\
  mysql:8.0`,
        composeSnippet: `  mysql:
    image: mysql:8.0
    container_name: mysql
    restart: unless-stopped
    user: "1000:1000"
    environment:
      MYSQL_ROOT_PASSWORD: root
      MYSQL_DATABASE: devdb
      MYSQL_USER: vikash
      MYSQL_PASSWORD: vikash123
    ports:
      - "3306:3306"
    volumes:
      - mysql-data:/var/lib/mysql
    networks:
      - dev-net
    healthcheck:
      test: ["CMD", "mysqladmin", "ping", "-h", "localhost"]
      interval: 10s
      timeout: 5s
      retries: 5`,
        notes: "No alpine version. Pin to 8.0 not latest. NTFS pe named volume use karo.",
        official: true,
        recommended: true,
      },
      {
        name: "MariaDB (MySQL Alternative)",
        tag: "mariadb:11-lts",
        size: "~380MB",
        pullCmd: "docker pull mariadb:11-lts",
        runCmd: `docker run -d \\
  --name mariadb \\
  --network dev-net \\
  -e MARIADB_ROOT_PASSWORD=root \\
  -e MARIADB_DATABASE=devdb \\
  -p 3306:3306 \\
  -v mariadb-data:/var/lib/mysql \\
  mariadb:11-lts`,
        composeSnippet: `  mariadb:
    image: mariadb:11-lts
    container_name: mariadb
    restart: unless-stopped
    environment:
      MARIADB_ROOT_PASSWORD: root
      MARIADB_DATABASE: devdb
    ports:
      - "3306:3306"
    volumes:
      - mariadb-data:/var/lib/mysql
    networks:
      - dev-net`,
        notes: "MySQL compatible + 35% lighter. phpMyAdmin ke saath perfectly works.",
        official: true,
        recommended: false,
      },
      {
        name: "PostgreSQL",
        tag: "postgres:16-alpine",
        size: "~240MB",
        pullCmd: "docker pull postgres:16-alpine",
        runCmd: `docker run -d \\
  --name postgres \\
  --network dev-net \\
  -e POSTGRES_USER=vikash \\
  -e POSTGRES_PASSWORD=vikash123 \\
  -e POSTGRES_DB=devdb \\
  -p 5432:5432 \\
  -v pg-data:/var/lib/postgresql/data \\
  postgres:16-alpine`,
        composeSnippet: `  postgres:
    image: postgres:16-alpine
    container_name: postgres
    restart: unless-stopped
    environment:
      POSTGRES_USER: vikash
      POSTGRES_PASSWORD: vikash123
      POSTGRES_DB: devdb
    ports:
      - "5432:5432"
    volumes:
      - pg-data:/var/lib/postgresql/data
    networks:
      - dev-net
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U vikash -d devdb"]
      interval: 10s
      timeout: 5s
      retries: 5`,
        notes: "Most reliable alpine DB image. 44% lighter than debian version.",
        official: true,
        recommended: true,
      },
      {
        name: "MongoDB",
        tag: "mongo:7.0",
        size: "~750MB",
        pullCmd: "docker pull mongo:7.0",
        runCmd: `docker run -d \\
  --name mongodb \\
  --network dev-net \\
  -e MONGO_INITDB_ROOT_USERNAME=vikash \\
  -e MONGO_INITDB_ROOT_PASSWORD=vikash123 \\
  -e MONGO_INITDB_DATABASE=devdb \\
  -p 27017:27017 \\
  -v mongo-data:/data/db \\
  mongo:7.0`,
        composeSnippet: `  mongodb:
    image: mongo:7.0
    container_name: mongodb
    restart: unless-stopped
    environment:
      MONGO_INITDB_ROOT_USERNAME: vikash
      MONGO_INITDB_ROOT_PASSWORD: vikash123
      MONGO_INITDB_DATABASE: devdb
    ports:
      - "27017:27017"
    volumes:
      - mongo-data:/data/db
    networks:
      - dev-net
    command: --wiredTigerCacheSizeGB 0.5`,
        notes: "No alpine. Use --wiredTigerCacheSizeGB 0.5 to limit RAM. Sewacity mein yahi use kiya.",
        official: true,
        recommended: true,
      },
      {
        name: "Redis",
        tag: "redis:7-alpine",
        size: "~30MB",
        pullCmd: "docker pull redis:7-alpine",
        runCmd: `docker run -d \\
  --name redis \\
  --network dev-net \\
  -p 6379:6379 \\
  -v redis-data:/data \\
  redis:7-alpine redis-server --appendonly yes`,
        composeSnippet: `  redis:
    image: redis:7-alpine
    container_name: redis
    restart: unless-stopped
    ports:
      - "6379:6379"
    volumes:
      - redis-data:/data
    networks:
      - dev-net
    command: redis-server --appendonly yes --requirepass vikash123`,
        notes: "Session caching, job queues, rate limiting. Alpine perfectly fine. Smallest image.",
        official: true,
        recommended: true,
      },
    ],
  },
  {
    id: "gui-tools",
    title: "DB GUI Tools",
    icon: "🖥️",
    color: "#f97316",
    images: [
      {
        name: "phpMyAdmin",
        tag: "phpmyadmin:5.2",
        size: "~500MB",
        pullCmd: "docker pull phpmyadmin:5.2",
        runCmd: `docker run -d \\
  --name phpmyadmin \\
  --network dev-net \\
  -e PMA_HOST=mysql \\
  -e PMA_PORT=3306 \\
  -e PMA_USER=root \\
  -e PMA_PASSWORD=root \\
  -p 8081:80 \\
  phpmyadmin:5.2`,
        composeSnippet: `  phpmyadmin:
    image: phpmyadmin:5.2
    container_name: phpmyadmin
    restart: unless-stopped
    ports:
      - "8081:80"
    environment:
      PMA_HOST: mysql        # ← mysql service name
      PMA_PORT: 3306
      PMA_USER: root
      PMA_PASSWORD: root
      UPLOAD_LIMIT: 300M
    depends_on:
      mysql:
        condition: service_healthy
    networks:
      - dev-net`,
        notes: "Pin version. PMA_HOST = MySQL container name — not localhost!",
        official: true,
        recommended: true,
      },
      {
        name: "pgAdmin 4",
        tag: "dpage/pgadmin4:latest",
        size: "~300MB",
        pullCmd: "docker pull dpage/pgadmin4:latest",
        runCmd: `docker run -d \\
  --name pgadmin \\
  --network dev-net \\
  -e PGADMIN_DEFAULT_EMAIL=vikash@dev.com \\
  -e PGADMIN_DEFAULT_PASSWORD=vikash123 \\
  -p 5050:80 \\
  dpage/pgadmin4:latest`,
        composeSnippet: `  pgadmin:
    image: dpage/pgadmin4:latest
    container_name: pgadmin
    restart: unless-stopped
    ports:
      - "5050:80"
    environment:
      PGADMIN_DEFAULT_EMAIL: vikash@dev.com
      PGADMIN_DEFAULT_PASSWORD: vikash123
    depends_on:
      - postgres
    networks:
      - dev-net`,
        notes: "PostgreSQL GUI. Open http://localhost:5050, connect to 'postgres' hostname.",
        official: false,
        recommended: true,
      },
      {
        name: "Mongo Express",
        tag: "mongo-express:1.0",
        size: "~200MB",
        pullCmd: "docker pull mongo-express:1.0",
        runCmd: `docker run -d \\
  --name mongo-express \\
  --network dev-net \\
  -e ME_CONFIG_MONGODB_ADMINUSERNAME=vikash \\
  -e ME_CONFIG_MONGODB_ADMINPASSWORD=vikash123 \\
  -e ME_CONFIG_MONGODB_URL=mongodb://vikash:vikash123@mongodb:27017/ \\
  -e ME_CONFIG_BASICAUTH=false \\
  -p 8082:8081 \\
  mongo-express:1.0`,
        composeSnippet: `  mongo-express:
    image: mongo-express:1.0
    container_name: mongo-express
    restart: unless-stopped
    ports:
      - "8082:8081"
    environment:
      ME_CONFIG_MONGODB_ADMINUSERNAME: vikash
      ME_CONFIG_MONGODB_ADMINPASSWORD: vikash123
      ME_CONFIG_MONGODB_URL: mongodb://vikash:vikash123@mongodb:27017/
      ME_CONFIG_BASICAUTH: "false"
    depends_on:
      - mongodb
    networks:
      - dev-net`,
        notes: "MongoDB GUI. URL mein 'mongodb' = container name not localhost.",
        official: false,
        recommended: true,
      },
    ],
  },
  {
    id: "web-servers",
    title: "Web Servers & Proxy",
    icon: "🌐",
    color: "#10b981",
    images: [
      {
        name: "NGINX",
        tag: "nginx:alpine",
        size: "~42MB",
        pullCmd: "docker pull nginx:alpine",
        runCmd: `docker run -d \\
  --name nginx \\
  --network dev-net \\
  -p 80:80 \\
  -p 443:443 \\
  -v ./nginx.conf:/etc/nginx/nginx.conf:ro \\
  -v ./certs:/etc/nginx/certs:ro \\
  nginx:alpine`,
        composeSnippet: `  nginx:
    image: nginx:alpine
    container_name: nginx
    restart: unless-stopped
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf:ro
      - ./certs:/etc/nginx/certs:ro
    depends_on:
      - api
    networks:
      - dev-net`,
        notes: "Reverse proxy for Node/Next.js apps. Alpine = 78% lighter than debian.",
        official: true,
        recommended: true,
      },
      {
        name: "Traefik",
        tag: "traefik:v3",
        size: "~150MB",
        pullCmd: "docker pull traefik:v3",
        runCmd: `docker run -d \\
  --name traefik \\
  -p 80:80 \\
  -p 8080:8080 \\
  -v /var/run/docker.sock:/var/run/docker.sock \\
  traefik:v3 --api.insecure=true --providers.docker`,
        composeSnippet: `  traefik:
    image: traefik:v3
    container_name: traefik
    restart: unless-stopped
    ports:
      - "80:80"
      - "8080:8080"
    volumes:
      - /var/run/docker.sock:/var/run/docker.sock:ro`,
        notes: "Auto-discover containers, auto SSL. Better than NGINX for multi-service setups.",
        official: true,
        recommended: false,
      },
    ],
  },
  {
    id: "runtimes",
    title: "Runtimes & Languages",
    icon: "⚡",
    color: "#8b5cf6",
    images: [
      {
        name: "Node.js",
        tag: "node:20-alpine",
        size: "~130MB",
        pullCmd: "docker pull node:20-alpine",
        runCmd: `docker run -it --rm \\
  --name node-app \\
  --network dev-net \\
  -p 3000:3000 \\
  -v $(pwd):/app \\
  -w /app \\
  node:20-alpine sh`,
        composeSnippet: `  api:
    image: node:20-alpine
    # OR build from Dockerfile:
    # build: .
    container_name: api
    restart: unless-stopped
    working_dir: /app
    ports:
      - "3000:3000"
    volumes:
      - .:/app
      - /app/node_modules
    environment:
      NODE_ENV: development
    command: sh -c "npm install && npm run dev"
    networks:
      - dev-net`,
        notes: "For production use multi-stage build. Alpine = 88% lighter than node:20.",
        official: true,
        recommended: true,
      },
      {
        name: "Node.js (native modules)",
        tag: "node:20-slim",
        size: "~220MB",
        pullCmd: "docker pull node:20-slim",
        runCmd: `docker run -it --rm \\
  --name node-slim \\
  -p 3000:3000 \\
  node:20-slim bash`,
        composeSnippet: `  api:
    image: node:20-slim
    container_name: api
    working_dir: /app
    volumes:
      - .:/app
    command: node dist/index.js`,
        notes: "Use when bcrypt, sharp, canvas fail on alpine. Debian-based = glibc support.",
        official: true,
        recommended: false,
      },
      {
        name: "Python",
        tag: "python:3.12-slim",
        size: "~130MB",
        pullCmd: "docker pull python:3.12-slim",
        runCmd: `docker run -it --rm \\
  --name python-app \\
  -p 8000:8000 \\
  -v $(pwd):/app \\
  -w /app \\
  python:3.12-slim bash`,
        composeSnippet: `  python-api:
    image: python:3.12-slim
    container_name: python-api
    working_dir: /app
    volumes:
      - .:/app
    ports:
      - "8000:8000"
    command: sh -c "pip install -r requirements.txt && python app.py"`,
        notes: "Slim > Alpine for Python (C extensions compile better). Good for FastAPI/Django.",
        official: true,
        recommended: true,
      },
    ],
  },
  {
    id: "devops-tools",
    title: "DevOps & Monitoring",
    icon: "🔧",
    color: "#ec4899",
    images: [
      {
        name: "Portainer (Docker GUI)",
        tag: "portainer/portainer-ce:latest",
        size: "~300MB",
        pullCmd: "docker pull portainer/portainer-ce:latest",
        runCmd: `docker run -d \\
  --name portainer \\
  --restart always \\
  -p 9443:9443 \\
  -v /var/run/docker.sock:/var/run/docker.sock \\
  -v portainer-data:/data \\
  portainer/portainer-ce:latest`,
        composeSnippet: `  portainer:
    image: portainer/portainer-ce:latest
    container_name: portainer
    restart: always
    ports:
      - "9443:9443"
    volumes:
      - /var/run/docker.sock:/var/run/docker.sock
      - portainer-data:/data`,
        notes: "Full Docker GUI — manage containers, images, volumes visually. Open https://localhost:9443.",
        official: false,
        recommended: true,
      },
      {
        name: "Mailhog (Email Testing)",
        tag: "mailhog/mailhog:latest",
        size: "~50MB",
        pullCmd: "docker pull mailhog/mailhog:latest",
        runCmd: `docker run -d \\
  --name mailhog \\
  --network dev-net \\
  -p 1025:1025 \\
  -p 8025:8025 \\
  mailhog/mailhog:latest`,
        composeSnippet: `  mailhog:
    image: mailhog/mailhog:latest
    container_name: mailhog
    ports:
      - "1025:1025"   # SMTP
      - "8025:8025"   # Web UI
    networks:
      - dev-net`,
        notes: "Local email testing. SMTP_HOST=mailhog, SMTP_PORT=1025 in your app. UI at :8025.",
        official: false,
        recommended: true,
      },
      {
        name: "MinIO (S3 compatible)",
        tag: "minio/minio:latest",
        size: "~400MB",
        pullCmd: "docker pull minio/minio:latest",
        runCmd: `docker run -d \\
  --name minio \\
  --network dev-net \\
  -e MINIO_ROOT_USER=vikash \\
  -e MINIO_ROOT_PASSWORD=vikash123 \\
  -p 9000:9000 \\
  -p 9001:9001 \\
  -v minio-data:/data \\
  minio/minio:latest server /data --console-address ":9001"`,
        composeSnippet: `  minio:
    image: minio/minio:latest
    container_name: minio
    environment:
      MINIO_ROOT_USER: vikash
      MINIO_ROOT_PASSWORD: vikash123
    ports:
      - "9000:9000"
      - "9001:9001"
    volumes:
      - minio-data:/data
    command: server /data --console-address ":9001"
    networks:
      - dev-net`,
        notes: "Local AWS S3 replacement. Use in dev instead of real S3. Console at :9001.",
        official: false,
        recommended: true,
      },
      {
        name: "Adminer (Universal DB GUI)",
        tag: "adminer:latest",
        size: "~80MB",
        pullCmd: "docker pull adminer:latest",
        runCmd: `docker run -d \\
  --name adminer \\
  --network dev-net \\
  -p 8080:8080 \\
  adminer:latest`,
        composeSnippet: `  adminer:
    image: adminer:latest
    container_name: adminer
    ports:
      - "8080:8080"
    networks:
      - dev-net`,
        notes: "One GUI for MySQL, PostgreSQL, SQLite, MongoDB. Lightest DB GUI available.",
        official: true,
        recommended: true,
      },
    ],
  },
];

// ─── COMPOSE SYNTAX GUIDE ────────────────────────────────────────────────────

export interface ComposeSyntax {
  key: string;
  type: string;
  desc: string;
  example: string;
}

export const composeSyntaxGuide = `version: '3.8'          # Compose file version

services:               # All containers defined here
  
  api:                  # Service name (used as hostname in network)
    image: node:20-alpine          # Use existing image
    build: ./backend               # OR build from Dockerfile
    build:                         # OR detailed build config
      context: ./backend
      dockerfile: Dockerfile.prod
      args:
        NODE_ENV: production
    
    container_name: my-api         # Optional: custom name
    restart: unless-stopped        # always | on-failure | no
    
    ports:
      - "3000:3000"                # HOST:CONTAINER
      - "127.0.0.1:3001:3001"     # Bind to localhost only
    
    environment:                   # Env variables
      NODE_ENV: production
      PORT: 3000
    env_file: .env                 # Load from .env file
    
    volumes:
      - .:/app                     # Bind mount (dev)
      - /app/node_modules          # Anonymous volume (protect)
      - mydata:/app/data           # Named volume (persist)
      - ./config.json:/app/config.json:ro  # Read-only
    
    networks:
      - backend-net
      - frontend-net
    
    depends_on:                    # Start order
      mongodb:
        condition: service_healthy  # Wait for healthcheck
    
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:3000/health"]
      interval: 30s
      timeout: 10s
      retries: 3
      start_period: 40s
    
    deploy:                        # Resource limits
      resources:
        limits:
          cpus: '1.0'
          memory: 512M
    
    command: node dist/index.js    # Override CMD
    entrypoint: /app/entrypoint.sh # Override ENTRYPOINT
    working_dir: /app
    user: "1000:1000"             # Run as specific user (NTFS fix)
    
    labels:
      - "traefik.enable=true"

volumes:                           # Named volumes
  mydata:                          # Docker managed
  pgdata:
    driver: local
    driver_opts:
      type: none
      device: /media/DEVELOPER/linux/data/postgres
      o: bind

networks:                          # Custom networks
  backend-net:
    driver: bridge
  frontend-net:
    driver: bridge
  external-net:
    external: true                 # Use existing network`;

// ─── COMPLETE FULL-STACK COMPOSE ─────────────────────────────────────────────

export const fullStackCompose = `version: '3.8'

# ── Full Developer Stack ──────────────────────────────────
# Includes: Node API, MongoDB, MySQL, Redis, NGINX, phpMyAdmin, Mongo Express, Mailhog

services:

  # ── Reverse Proxy ──────────────────────────────────────
  nginx:
    image: nginx:alpine
    container_name: nginx
    restart: unless-stopped
    ports:
      - "80:80"
    volumes:
      - ./nginx.conf:/etc/nginx/conf.d/default.conf:ro
    depends_on:
      - api
    networks:
      - dev-net

  # ── Node.js API ────────────────────────────────────────
  api:
    build:
      context: ./backend
      dockerfile: Dockerfile
    container_name: api
    restart: unless-stopped
    user: "1000:1000"
    environment:
      NODE_ENV: development
      PORT: 3000
      MONGO_URI: mongodb://vikash:vikash123@mongodb:27017/devdb
      MYSQL_HOST: mysql
      MYSQL_USER: vikash
      MYSQL_PASSWORD: vikash123
      REDIS_URL: redis://redis:6379
    volumes:
      - ./backend:/app
      - /app/node_modules
    depends_on:
      mongodb:
        condition: service_healthy
      mysql:
        condition: service_healthy
    networks:
      - dev-net

  # ── MongoDB ────────────────────────────────────────────
  mongodb:
    image: mongo:7.0
    container_name: mongodb
    restart: unless-stopped
    environment:
      MONGO_INITDB_ROOT_USERNAME: vikash
      MONGO_INITDB_ROOT_PASSWORD: vikash123
    volumes:
      - mongo-data:/data/db
    networks:
      - dev-net
    command: --wiredTigerCacheSizeGB 0.5
    healthcheck:
      test: ["CMD", "mongosh", "--eval", "db.adminCommand('ping')"]
      interval: 10s
      timeout: 5s
      retries: 5

  # ── MySQL ──────────────────────────────────────────────
  mysql:
    image: mysql:8.0
    container_name: mysql
    restart: unless-stopped
    user: "1000:1000"
    environment:
      MYSQL_ROOT_PASSWORD: root
      MYSQL_DATABASE: devdb
      MYSQL_USER: vikash
      MYSQL_PASSWORD: vikash123
    volumes:
      - mysql-data:/var/lib/mysql
    networks:
      - dev-net
    healthcheck:
      test: ["CMD", "mysqladmin", "ping", "-h", "localhost"]
      interval: 10s
      timeout: 5s
      retries: 5

  # ── Redis ──────────────────────────────────────────────
  redis:
    image: redis:7-alpine
    container_name: redis
    restart: unless-stopped
    volumes:
      - redis-data:/data
    networks:
      - dev-net
    command: redis-server --appendonly yes

  # ── phpMyAdmin ────────────────────────────────────────
  phpmyadmin:
    image: phpmyadmin:5.2
    container_name: phpmyadmin
    restart: unless-stopped
    ports:
      - "8081:80"
    environment:
      PMA_HOST: mysql
      PMA_PORT: 3306
      PMA_USER: root
      PMA_PASSWORD: root
    depends_on:
      mysql:
        condition: service_healthy
    networks:
      - dev-net

  # ── Mongo Express ─────────────────────────────────────
  mongo-express:
    image: mongo-express:1.0
    container_name: mongo-express
    restart: unless-stopped
    ports:
      - "8082:8081"
    environment:
      ME_CONFIG_MONGODB_ADMINUSERNAME: vikash
      ME_CONFIG_MONGODB_ADMINPASSWORD: vikash123
      ME_CONFIG_MONGODB_URL: mongodb://vikash:vikash123@mongodb:27017/
      ME_CONFIG_BASICAUTH: "false"
    depends_on:
      - mongodb
    networks:
      - dev-net

  # ── Mailhog (Email Testing) ───────────────────────────
  mailhog:
    image: mailhog/mailhog:latest
    container_name: mailhog
    ports:
      - "1025:1025"
      - "8025:8025"
    networks:
      - dev-net

# ── Volumes ───────────────────────────────────────────────
volumes:
  mongo-data:
  mysql-data:
  redis-data:

# ── Networks ──────────────────────────────────────────────
networks:
  dev-net:
    driver: bridge`;

// ─── NETWORK & VOLUME GUIDE ──────────────────────────────────────────────────

export interface NetworkType {
  name: string;
  driver: string;
  useCase: string;
  cmd: string;
}

export const networkTypes: NetworkType[] = [
  { name: "Bridge (default)", driver: "bridge", useCase: "Same host containers communicate. Most common dev setup.", cmd: "docker network create --driver bridge mynet" },
  { name: "Host", driver: "host", useCase: "Container uses host's network directly. No isolation. Linux only.", cmd: "docker run --network host nginx" },
  { name: "None", driver: "none", useCase: "No networking. Completely isolated container.", cmd: "docker run --network none myapp" },
  { name: "Overlay", driver: "overlay", useCase: "Multi-host networking (Docker Swarm). Production clusters.", cmd: "docker network create --driver overlay --attachable mynet" },
  { name: "Macvlan", driver: "macvlan", useCase: "Container gets its own MAC/IP on network. Advanced use.", cmd: "docker network create --driver macvlan mynet" },
];

export const networkCommands = [
  { cmd: "docker network create mynet", desc: "Create bridge network" },
  { cmd: "docker network create --driver bridge --subnet 172.20.0.0/16 mynet", desc: "Custom subnet" },
  { cmd: "docker network ls", desc: "List all networks" },
  { cmd: "docker network inspect mynet", desc: "Network details (connected containers, IPs)" },
  { cmd: "docker network connect mynet container1", desc: "Connect running container to network" },
  { cmd: "docker network disconnect mynet container1", desc: "Disconnect container from network" },
  { cmd: "docker network rm mynet", desc: "Remove network (no containers attached)" },
  { cmd: "docker network prune", desc: "Remove ALL unused networks" },
  { cmd: "docker inspect container1 | grep -A 20 Networks", desc: "Container's network info" },
];

export const volumeCommands = [
  { cmd: "docker volume create mydata", desc: "Create named volume" },
  { cmd: "docker volume ls", desc: "List all volumes" },
  { cmd: "docker volume inspect mydata", desc: "Volume details (mountpoint on host)" },
  { cmd: "docker volume rm mydata", desc: "Remove volume (must not be in use)" },
  { cmd: "docker volume prune", desc: "Remove ALL unused volumes", danger: true },
  { cmd: "docker run -v mydata:/app/data myapp", desc: "Mount named volume" },
  { cmd: "docker run -v $(pwd):/app myapp", desc: "Bind mount (current dir)" },
  { cmd: "docker run -v /host/path:/container/path:ro myapp", desc: "Read-only bind mount" },
  { cmd: "docker run -v /app/node_modules myapp", desc: "Anonymous volume (protect node_modules)" },
];

// ─── CLEANUP COMMANDS ────────────────────────────────────────────────────────

export interface CleanupCommand {
  cmd: string;
  desc: string;
  frees: string;
  danger: boolean;
  nuclear: boolean;
}

export const cleanupCommands: CleanupCommand[] = [
  // Containers
  { cmd: "docker container prune", desc: "Remove all stopped containers", frees: "Low", danger: false, nuclear: false },
  { cmd: "docker rm $(docker ps -aq)", desc: "Remove ALL containers (stop first)", frees: "Low", danger: true, nuclear: false },
  { cmd: "docker rm -f $(docker ps -aq)", desc: "Force remove ALL running containers", frees: "Low", danger: true, nuclear: false },
  // Images
  { cmd: "docker image prune", desc: "Remove dangling (untagged) images", frees: "Medium", danger: false, nuclear: false },
  { cmd: "docker image prune -a", desc: "Remove ALL unused images", frees: "High", danger: true, nuclear: false },
  { cmd: "docker rmi $(docker images -q)", desc: "Remove ALL images", frees: "High", danger: true, nuclear: false },
  // Volumes
  { cmd: "docker volume prune", desc: "Remove unused volumes (no containers)", frees: "High", danger: true, nuclear: false },
  { cmd: "docker volume rm $(docker volume ls -q)", desc: "Remove ALL volumes including data", frees: "High", danger: true, nuclear: true },
  // Networks
  { cmd: "docker network prune", desc: "Remove unused custom networks", frees: "Low", danger: false, nuclear: false },
  // Build cache
  { cmd: "docker builder prune", desc: "Remove build cache", frees: "Medium", danger: false, nuclear: false },
  { cmd: "docker builder prune -a", desc: "Remove ALL build cache", frees: "High", danger: false, nuclear: false },
  // System
  { cmd: "docker system df", desc: "Show Docker disk usage breakdown", frees: "—", danger: false, nuclear: false },
  { cmd: "docker system prune", desc: "Remove stopped containers + dangling images + unused networks", frees: "Medium", danger: true, nuclear: false },
  { cmd: "docker system prune -a", desc: "Remove ALL unused resources", frees: "Very High", danger: true, nuclear: false },
  { cmd: "docker system prune -a --volumes", desc: "NUCLEAR — remove everything except running containers", frees: "Maximum", danger: true, nuclear: true },
];

// ─── COMMUNICATION EXAMPLES (moved from cheatsheets.ts) ──────────────────────
export interface CommunicationStep {
  step: string;
  cmd: string;
  explain: string;
}
export interface DockerCommunicationExample {
  title: string;
  desc: string;
  steps: CommunicationStep[];
  compose: string;
}

export const dockerCommunicationExamples: DockerCommunicationExample[] = [
  {
    title: "phpMyAdmin + MySQL",
    desc: "Two containers on same network — phpMyAdmin talks to MySQL using container name",
    steps: [
      { step: "1. Network banao", cmd: "docker network create dev-net", explain: "Custom bridge network — dono containers isme rahenge" },
      { step: "2. MySQL start karo (named volume — NTFS safe)", cmd: "docker run -d --name mysql --network dev-net --user 1000:1000 -e MYSQL_ROOT_PASSWORD=root -e MYSQL_DATABASE=devdb -p 3306:3306 -v mysql-data:/var/lib/mysql mysql:8.0", explain: "Container name 'mysql' = hostname. Named volume NTFS pe kaam karta hai." },
      { step: "3. phpMyAdmin start karo", cmd: "docker run -d --name phpmyadmin --network dev-net -e PMA_HOST=mysql -e PMA_PORT=3306 -p 8081:80 phpmyadmin:5.2", explain: "PMA_HOST=mysql — yahi container name DNS ki tarah kaam karta hai. localhost nahi!" },
      { step: "4. Open browser", cmd: "open http://localhost:8081", explain: "Login: root / root. Server field mein 'mysql' already set hoga." },
    ],
    compose: `version: '3.8'
services:
  mysql:
    image: mysql:8.0
    container_name: mysql
    user: "1000:1000"
    environment:
      MYSQL_ROOT_PASSWORD: root
      MYSQL_DATABASE: devdb
    volumes:
      - mysql-data:/var/lib/mysql
    networks:
      - dev-net
    healthcheck:
      test: ["CMD", "mysqladmin", "ping", "-h", "localhost"]
      interval: 10s
      retries: 5

  phpmyadmin:
    image: phpmyadmin:5.2
    container_name: phpmyadmin
    ports:
      - "8081:80"
    environment:
      PMA_HOST: mysql        # ← container name, not localhost
      PMA_PORT: 3306
    depends_on:
      mysql:
        condition: service_healthy
    networks:
      - dev-net

volumes:
  mysql-data:
networks:
  dev-net:`,
  },
  {
    title: "Node.js API + MongoDB",
    desc: "MERN backend connects to MongoDB using service name in connection string",
    steps: [
      { step: "1. Network", cmd: "docker network create mern-net", explain: "Isolated network for MERN stack" },
      { step: "2. MongoDB", cmd: "docker run -d --name mongodb --network mern-net -v mongo-data:/data/db -e MONGO_INITDB_ROOT_USERNAME=admin -e MONGO_INITDB_ROOT_PASSWORD=secret mongo:7.0", explain: "Container name 'mongodb' = hostname" },
      { step: "3. Node API with connection string", cmd: "docker run -d --name api --network mern-net -e MONGO_URI=mongodb://admin:secret@mongodb:27017/devdb -p 5000:5000 myapi:latest", explain: "MONGO_URI mein 'mongodb' = container name — localhost nahi!" },
    ],
    compose: `version: '3.8'
services:
  mongodb:
    image: mongo:7.0
    container_name: mongodb
    environment:
      MONGO_INITDB_ROOT_USERNAME: admin
      MONGO_INITDB_ROOT_PASSWORD: secret
    volumes:
      - mongo-data:/data/db
    networks:
      - mern-net

  api:
    build: ./backend
    container_name: api
    ports:
      - "5000:5000"
    environment:
      # 'mongodb' = container/service name
      MONGO_URI: mongodb://admin:secret@mongodb:27017/devdb
    depends_on:
      - mongodb
    networks:
      - mern-net

volumes:
  mongo-data:
networks:
  mern-net:`,
  },
];
