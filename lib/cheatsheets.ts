export interface Command {
  cmd: string;
  desc: string;
  tag?: "tip" | "warn" | "danger" | "note";
}

export interface Section {
  id: string;
  title: string;
  commands: Command[];
}

export interface CheatSheet {
  id: string;
  title: string;
  icon: string;
  color: string;
  desc: string;
  sections: Section[];
}

export const cheatsheets: CheatSheet[] = [
  {
    id: "docker",
    title: "Docker",
    icon: "🐳",
    color: "#00d4ff",
    desc: "Container lifecycle, compose, volumes, networking & production patterns",
    sections: [
      {
        id: "docker-basics",
        title: "Basics & Install Verify",
        commands: [
          { cmd: "docker version", desc: "Docker version check" },
          { cmd: "docker info", desc: "System-wide Docker info" },
          { cmd: "docker compose version", desc: "Compose version check" },
          { cmd: "docker run hello-world", desc: "Test installation" },
          { cmd: "docker run -it ubuntu bash", desc: "Interactive Ubuntu container" },
        ],
      },
      {
        id: "docker-images",
        title: "Image Commands",
        commands: [
          { cmd: "docker pull nginx", desc: "Download image from registry" },
          { cmd: "docker images", desc: "List all local images" },
          { cmd: "docker image ls", desc: "List images (new syntax)" },
          { cmd: "docker rmi image-name", desc: "Remove an image" },
          { cmd: "docker image prune", desc: "Remove dangling images" },
          { cmd: "docker image prune -a", desc: "Remove ALL unused images", tag: "danger" },
          { cmd: "docker build -t myapp:1.0 .", desc: "Build image from Dockerfile" },
          { cmd: "docker build --no-cache -t myapp .", desc: "Fresh build, no cache" },
          { cmd: "docker build -f Dockerfile.prod -t myapp:prod .", desc: "Custom Dockerfile" },
        ],
      },
      {
        id: "docker-containers",
        title: "Container Lifecycle",
        commands: [
          { cmd: "docker run -d --name myapp nginx", desc: "Run detached with name" },
          { cmd: "docker run -p 3000:3000 myapp", desc: "Map host:container port" },
          { cmd: "docker run -e NODE_ENV=production myapp", desc: "Set env variable" },
          { cmd: "docker run --env-file .env myapp", desc: "Load .env file" },
          { cmd: "docker run --user 1000:1000 myapp", desc: "Run as specific UID (NTFS fix)", tag: "tip" },
          { cmd: "docker run --restart unless-stopped myapp", desc: "Auto-restart policy" },
          { cmd: "docker run --memory 512m --cpus 1.5 myapp", desc: "Resource limits" },
          { cmd: "docker start myapp", desc: "Start stopped container" },
          { cmd: "docker stop myapp", desc: "Graceful stop (SIGTERM)" },
          { cmd: "docker restart myapp", desc: "Stop then start" },
          { cmd: "docker rm myapp", desc: "Remove container" },
          { cmd: "docker rm -f myapp", desc: "Force remove running container", tag: "danger" },
        ],
      },
      {
        id: "docker-inspect",
        title: "Inspect & Debug",
        commands: [
          { cmd: "docker ps", desc: "List running containers" },
          { cmd: "docker ps -a", desc: "List all containers (including stopped)" },
          { cmd: 'docker ps --format "table {{.Names}}\\t{{.Status}}\\t{{.Ports}}"', desc: "Clean table format" },
          { cmd: "docker logs myapp", desc: "Container logs" },
          { cmd: "docker logs -f myapp", desc: "Follow live logs" },
          { cmd: "docker logs --tail 50 myapp", desc: "Last 50 lines" },
          { cmd: "docker logs --since 10m myapp", desc: "Logs from last 10 mins" },
          { cmd: "docker inspect myapp", desc: "Full container JSON config" },
          { cmd: "docker stats", desc: "Live CPU/RAM/Network usage" },
          { cmd: "docker top myapp", desc: "Processes inside container" },
          { cmd: "docker exec -it myapp bash", desc: "Shell into running container" },
          { cmd: "docker exec -it myapp sh", desc: "Use sh if bash not available" },
          { cmd: "docker run --rm -it --entrypoint bash myapp", desc: "Override entrypoint to debug", tag: "tip" },
          { cmd: "docker cp myapp:/app/logs ./logs", desc: "Copy from container to host" },
          { cmd: "docker cp ./config.json myapp:/app/", desc: "Copy from host to container" },
        ],
      },
      {
        id: "docker-volumes",
        title: "Volumes",
        commands: [
          { cmd: "docker volume create mydata", desc: "Create named volume" },
          { cmd: "docker volume ls", desc: "List all volumes" },
          { cmd: "docker volume inspect mydata", desc: "Volume details & mountpoint" },
          { cmd: "docker volume rm mydata", desc: "Remove volume" },
          { cmd: "docker volume prune", desc: "Remove unused volumes", tag: "warn" },
          { cmd: "docker run -v mydata:/app/data myapp", desc: "Mount named volume" },
          { cmd: "docker run -v $(pwd):/app myapp", desc: "Bind mount current directory" },
        ],
      },
      {
        id: "docker-networks",
        title: "Networks",
        commands: [
          { cmd: "docker network create mynet", desc: "Create custom network" },
          { cmd: "docker network ls", desc: "List networks" },
          { cmd: "docker network inspect mynet", desc: "Network details" },
          { cmd: "docker network connect mynet myapp", desc: "Connect container to network" },
          { cmd: "docker network disconnect mynet myapp", desc: "Disconnect container" },
          { cmd: "docker run --network mynet myapp", desc: "Run in specific network" },
        ],
      },
      {
        id: "docker-compose",
        title: "Docker Compose",
        commands: [
          { cmd: "docker compose up", desc: "Start all services" },
          { cmd: "docker compose up -d", desc: "Start in background (detached)" },
          { cmd: "docker compose up --build", desc: "Rebuild images then start" },
          { cmd: "docker compose down", desc: "Stop and remove containers" },
          { cmd: "docker compose down -v", desc: "Also remove volumes", tag: "warn" },
          { cmd: "docker compose ps", desc: "Service status" },
          { cmd: "docker compose logs -f", desc: "Follow all service logs" },
          { cmd: "docker compose logs api", desc: "Specific service logs" },
          { cmd: "docker compose exec api bash", desc: "Shell into service" },
          { cmd: "docker compose restart api", desc: "Restart single service" },
          { cmd: "docker compose pull", desc: "Pull latest images" },
          { cmd: "docker compose config", desc: "Validate & view parsed config" },
        ],
      },
      {
        id: "docker-registry",
        title: "Registry & Push",
        commands: [
          { cmd: "docker login", desc: "Login to DockerHub" },
          { cmd: "docker tag myapp:latest vikash/myapp:1.0", desc: "Tag image for registry" },
          { cmd: "docker push vikash/myapp:1.0", desc: "Push to DockerHub" },
          { cmd: "docker pull vikash/myapp:1.0", desc: "Pull from DockerHub" },
          { cmd: "docker save -o myapp.tar myapp:latest", desc: "Export image to tar" },
          { cmd: "docker load -i myapp.tar", desc: "Import image from tar" },
        ],
      },
      {
        id: "docker-cleanup",
        title: "Cleanup & Space",
        commands: [
          { cmd: "docker system df", desc: "Show Docker disk usage" },
          { cmd: "docker system prune", desc: "Remove stopped containers + dangling images" },
          { cmd: "docker system prune -a", desc: "Remove ALL unused resources", tag: "danger" },
          { cmd: "docker container prune", desc: "Remove stopped containers" },
          { cmd: "docker image prune -a", desc: "Remove unused images" },
          { cmd: "docker volume prune", desc: "Remove unused volumes" },
        ],
      },
    ],
  },
  {
    id: "git",
    title: "Git",
    icon: "🌿",
    color: "#f97316",
    desc: "Version control — from basics to advanced branching, rebasing & workflows",
    sections: [
      {
        id: "git-setup",
        title: "Setup & Config",
        commands: [
          { cmd: "git config --global user.name 'Vikash Kumar'", desc: "Set global username" },
          { cmd: "git config --global user.email 'you@email.com'", desc: "Set global email" },
          { cmd: "git config --global init.defaultBranch main", desc: "Default branch = main" },
          { cmd: "git config --global core.editor 'code --wait'", desc: "VS Code as editor" },
          { cmd: "git config --list", desc: "View all config" },
          { cmd: "git config --global pull.rebase false", desc: "Merge on pull (no rebase)" },
        ],
      },
      {
        id: "git-basics",
        title: "Basic Workflow",
        commands: [
          { cmd: "git init", desc: "Initialize new repo" },
          { cmd: "git clone https://github.com/user/repo.git", desc: "Clone remote repo" },
          { cmd: "git status", desc: "Working tree status" },
          { cmd: "git add .", desc: "Stage all changes" },
          { cmd: "git add file.ts", desc: "Stage specific file" },
          { cmd: "git commit -m 'feat: add auth'", desc: "Commit with message" },
          { cmd: "git commit -am 'fix: bug'", desc: "Stage + commit tracked files" },
          { cmd: "git push origin main", desc: "Push to remote" },
          { cmd: "git pull", desc: "Pull latest changes" },
          { cmd: "git fetch origin", desc: "Fetch without merging" },
        ],
      },
      {
        id: "git-branches",
        title: "Branching",
        commands: [
          { cmd: "git branch", desc: "List local branches" },
          { cmd: "git branch -a", desc: "List all branches (remote too)" },
          { cmd: "git branch feature/auth", desc: "Create new branch" },
          { cmd: "git checkout feature/auth", desc: "Switch to branch" },
          { cmd: "git checkout -b feature/auth", desc: "Create + switch in one command" },
          { cmd: "git switch -c feature/auth", desc: "Modern create + switch" },
          { cmd: "git merge feature/auth", desc: "Merge branch into current" },
          { cmd: "git branch -d feature/auth", desc: "Delete merged branch" },
          { cmd: "git branch -D feature/auth", desc: "Force delete branch", tag: "warn" },
          { cmd: "git push origin --delete feature/auth", desc: "Delete remote branch" },
        ],
      },
      {
        id: "git-history",
        title: "Log & History",
        commands: [
          { cmd: "git log", desc: "Full commit history" },
          { cmd: "git log --oneline --graph --all", desc: "Pretty graph view" },
          { cmd: "git log --oneline -10", desc: "Last 10 commits" },
          { cmd: "git diff", desc: "Unstaged changes" },
          { cmd: "git diff --staged", desc: "Staged changes" },
          { cmd: "git show abc1234", desc: "Show specific commit" },
          { cmd: "git blame file.ts", desc: "Who changed what line" },
        ],
      },
      {
        id: "git-undo",
        title: "Undo & Reset",
        commands: [
          { cmd: "git restore file.ts", desc: "Discard unstaged changes" },
          { cmd: "git restore --staged file.ts", desc: "Unstage file" },
          { cmd: "git reset HEAD~1", desc: "Undo last commit, keep changes" },
          { cmd: "git reset --hard HEAD~1", desc: "Undo + discard changes", tag: "danger" },
          { cmd: "git revert abc1234", desc: "Safe undo — creates new commit" },
          { cmd: "git stash", desc: "Stash current changes" },
          { cmd: "git stash pop", desc: "Apply and drop last stash" },
          { cmd: "git stash list", desc: "List all stashes" },
          { cmd: "git stash drop stash@{0}", desc: "Delete specific stash" },
        ],
      },
      {
        id: "git-advanced",
        title: "Advanced",
        commands: [
          { cmd: "git rebase main", desc: "Rebase current branch onto main" },
          { cmd: "git rebase -i HEAD~3", desc: "Interactive rebase last 3 commits" },
          { cmd: "git cherry-pick abc1234", desc: "Apply specific commit" },
          { cmd: "git tag v1.0.0", desc: "Create lightweight tag" },
          { cmd: "git tag -a v1.0.0 -m 'Release'", desc: "Annotated tag" },
          { cmd: "git push origin --tags", desc: "Push all tags" },
          { cmd: "git remote -v", desc: "List remote URLs" },
          { cmd: "git remote add origin <url>", desc: "Add remote" },
          { cmd: "git remote set-url origin <url>", desc: "Change remote URL" },
        ],
      },
    ],
  },
  {
    id: "kubernetes",
    title: "Kubernetes",
    icon: "☸️",
    color: "#7c3aed",
    desc: "K8s fundamentals — pods, deployments, services, ingress & kubectl mastery",
    sections: [
      {
        id: "k8s-basics",
        title: "kubectl Basics",
        commands: [
          { cmd: "kubectl version --client", desc: "kubectl version" },
          { cmd: "kubectl cluster-info", desc: "Cluster info" },
          { cmd: "kubectl config get-contexts", desc: "List contexts" },
          { cmd: "kubectl config use-context myctx", desc: "Switch context" },
          { cmd: "kubectl get nodes", desc: "List cluster nodes" },
          { cmd: "kubectl get all", desc: "All resources in namespace" },
          { cmd: "kubectl get all -A", desc: "All resources all namespaces" },
        ],
      },
      {
        id: "k8s-pods",
        title: "Pods",
        commands: [
          { cmd: "kubectl get pods", desc: "List pods" },
          { cmd: "kubectl get pods -o wide", desc: "Pods with node info" },
          { cmd: "kubectl describe pod mypod", desc: "Pod details & events" },
          { cmd: "kubectl logs mypod", desc: "Pod logs" },
          { cmd: "kubectl logs -f mypod", desc: "Follow pod logs" },
          { cmd: "kubectl exec -it mypod -- bash", desc: "Shell into pod" },
          { cmd: "kubectl delete pod mypod", desc: "Delete pod" },
          { cmd: "kubectl run nginx --image=nginx", desc: "Quick run pod" },
        ],
      },
      {
        id: "k8s-deployments",
        title: "Deployments",
        commands: [
          { cmd: "kubectl get deployments", desc: "List deployments" },
          { cmd: "kubectl apply -f deployment.yaml", desc: "Apply config file" },
          { cmd: "kubectl delete -f deployment.yaml", desc: "Delete from config" },
          { cmd: "kubectl scale deployment myapp --replicas=3", desc: "Scale deployment" },
          { cmd: "kubectl rollout status deployment/myapp", desc: "Rollout status" },
          { cmd: "kubectl rollout history deployment/myapp", desc: "Rollout history" },
          { cmd: "kubectl rollout undo deployment/myapp", desc: "Rollback", tag: "tip" },
          { cmd: "kubectl set image deployment/myapp app=myapp:v2", desc: "Update image" },
        ],
      },
      {
        id: "k8s-services",
        title: "Services & Networking",
        commands: [
          { cmd: "kubectl get services", desc: "List services" },
          { cmd: "kubectl expose deployment myapp --port=80 --type=NodePort", desc: "Expose deployment" },
          { cmd: "kubectl port-forward pod/mypod 8080:80", desc: "Local port forward" },
          { cmd: "kubectl get ingress", desc: "List ingress rules" },
          { cmd: "kubectl get endpoints", desc: "Service endpoints" },
        ],
      },
      {
        id: "k8s-config",
        title: "ConfigMaps & Secrets",
        commands: [
          { cmd: "kubectl get configmaps", desc: "List configmaps" },
          { cmd: "kubectl create configmap myconfig --from-file=config.yaml", desc: "Create from file" },
          { cmd: "kubectl get secrets", desc: "List secrets" },
          { cmd: "kubectl create secret generic mysecret --from-literal=key=value", desc: "Create secret" },
          { cmd: "kubectl describe secret mysecret", desc: "Secret details (no values)" },
        ],
      },
      {
        id: "k8s-namespace",
        title: "Namespaces",
        commands: [
          { cmd: "kubectl get namespaces", desc: "List namespaces" },
          { cmd: "kubectl create namespace staging", desc: "Create namespace" },
          { cmd: "kubectl get pods -n staging", desc: "Pods in namespace" },
          { cmd: "kubectl config set-context --current --namespace=staging", desc: "Set default namespace" },
        ],
      },
    ],
  },
  {
    id: "linux",
    title: "Linux",
    icon: "🐧",
    color: "#10b981",
    desc: "Essential Linux commands — file system, processes, permissions, networking & more",
    sections: [
      {
        id: "linux-navigation",
        title: "Navigation & Files",
        commands: [
          { cmd: "pwd", desc: "Current directory" },
          { cmd: "ls -la", desc: "List all files with permissions" },
          { cmd: "ls -lah", desc: "Human-readable sizes" },
          { cmd: "cd /path/to/dir", desc: "Change directory" },
          { cmd: "cd ~", desc: "Go to home directory" },
          { cmd: "cd -", desc: "Go to previous directory" },
          { cmd: "mkdir -p a/b/c", desc: "Create nested directories" },
          { cmd: "cp -r src/ dest/", desc: "Copy directory recursively" },
          { cmd: "mv file.txt newname.txt", desc: "Move/rename file" },
          { cmd: "rm -rf folder/", desc: "Force delete directory", tag: "danger" },
          { cmd: "find /path -name '*.log'", desc: "Find files by name" },
          { cmd: "find /path -size +100M", desc: "Find files larger than 100MB" },
          { cmd: "tree /path -L 2", desc: "Directory tree (2 levels)" },
          { cmd: "du -sh *", desc: "Directory sizes" },
          { cmd: "df -h", desc: "Disk usage" },
        ],
      },
      {
        id: "linux-permissions",
        title: "Permissions & Ownership",
        commands: [
          { cmd: "chmod 755 file.sh", desc: "rwxr-xr-x permissions" },
          { cmd: "chmod +x script.sh", desc: "Add execute permission" },
          { cmd: "chmod -R 777 folder/", desc: "Recursive permissions", tag: "warn" },
          { cmd: "chown vikash:vikash file", desc: "Change owner:group" },
          { cmd: "chown -R vikash /path", desc: "Recursive ownership change" },
          { cmd: "sudo chown root:root file && sudo chmod 4755 file", desc: "setuid bit (chrome-sandbox fix)", tag: "tip" },
          { cmd: "ls -la", desc: "View permissions" },
          { cmd: "umask 022", desc: "Default new file permissions" },
        ],
      },
      {
        id: "linux-process",
        title: "Processes",
        commands: [
          { cmd: "ps aux", desc: "All running processes" },
          { cmd: "ps aux | grep nginx", desc: "Find process by name" },
          { cmd: "kill PID", desc: "Graceful kill (SIGTERM)" },
          { cmd: "kill -9 PID", desc: "Force kill (SIGKILL)", tag: "warn" },
          { cmd: "pkill -f processname", desc: "Kill by name" },
          { cmd: "top", desc: "Live process monitor" },
          { cmd: "htop", desc: "Better process monitor" },
          { cmd: "nohup command &", desc: "Run in background, persist after logout" },
          { cmd: "jobs", desc: "List background jobs" },
          { cmd: "fg %1", desc: "Bring job to foreground" },
          { cmd: "systemctl status nginx", desc: "Service status" },
          { cmd: "systemctl start/stop/restart nginx", desc: "Control service" },
          { cmd: "systemctl enable nginx", desc: "Auto-start on boot" },
        ],
      },
      {
        id: "linux-network",
        title: "Networking",
        commands: [
          { cmd: "ip addr show", desc: "Network interfaces & IPs" },
          { cmd: "ip route", desc: "Routing table" },
          { cmd: "ss -tlnp", desc: "Listening ports (modern netstat)" },
          { cmd: "ss -tlnp | grep ':80'", desc: "Who is using port 80" },
          { cmd: "curl -I http://localhost", desc: "HTTP headers check" },
          { cmd: "curl -X POST -H 'Content-Type: application/json' -d '{\"key\":\"val\"}' http://api", desc: "POST request" },
          { cmd: "wget -O file.tar.gz https://url.com/file", desc: "Download file" },
          { cmd: "ping -c 4 google.com", desc: "Ping 4 times" },
          { cmd: "traceroute google.com", desc: "Trace network path" },
          { cmd: "nslookup domain.com", desc: "DNS lookup" },
          { cmd: "ssh user@server-ip", desc: "SSH connect" },
          { cmd: "scp file.txt user@server:/path/", desc: "Copy file over SSH" },
          { cmd: "rsync -avz src/ user@server:/dest/", desc: "Sync files over SSH" },
        ],
      },
      {
        id: "linux-text",
        title: "Text Processing",
        commands: [
          { cmd: "cat file.txt", desc: "Print file contents" },
          { cmd: "tail -f /var/log/nginx/error.log", desc: "Follow log file" },
          { cmd: "tail -n 100 file.log", desc: "Last 100 lines" },
          { cmd: "grep 'error' file.log", desc: "Search in file" },
          { cmd: "grep -r 'TODO' ./src/", desc: "Recursive search" },
          { cmd: "grep -i 'error' file.log", desc: "Case-insensitive search" },
          { cmd: "grep -n 'pattern' file", desc: "With line numbers" },
          { cmd: "sed -i 's/old/new/g' file.txt", desc: "Find and replace in file" },
          { cmd: "awk '{print $1}' file", desc: "Print first column" },
          { cmd: "sort file.txt | uniq -c | sort -rn", desc: "Count unique lines" },
          { cmd: "wc -l file.txt", desc: "Count lines" },
          { cmd: "cut -d',' -f1 file.csv", desc: "Cut column from CSV" },
        ],
      },
      {
        id: "linux-archive",
        title: "Archive & Compression",
        commands: [
          { cmd: "tar -czf archive.tar.gz folder/", desc: "Create gzip archive" },
          { cmd: "tar -xzf archive.tar.gz", desc: "Extract gzip archive" },
          { cmd: "tar -xzf archive.tar.gz -C /target/", desc: "Extract to specific dir" },
          { cmd: "zip -r archive.zip folder/", desc: "Create zip" },
          { cmd: "unzip archive.zip", desc: "Extract zip" },
          { cmd: "unzip archive.zip -d /target/", desc: "Extract zip to directory" },
        ],
      },
    ],
  },
  {
    id: "ubuntu-disk",
    title: "Ubuntu Disk Setup",
    icon: "💾",
    color: "#f59e0b",
    desc: "Safe disk partitioning, NTFS auto-mount, fstab config & developer partition setup",
    sections: [
      {
        id: "disk-info",
        title: "Disk Info & Partitions",
        commands: [
          { cmd: "df -h", desc: "Disk usage human-readable" },
          { cmd: "lsblk", desc: "Block devices tree" },
          { cmd: "lsblk -f", desc: "With filesystem types" },
          { cmd: "sudo fdisk -l", desc: "All partitions detailed" },
          { cmd: "sudo blkid", desc: "All partition UUIDs" },
          { cmd: "sudo blkid /dev/nvme0n1p7", desc: "Specific partition UUID" },
          { cmd: "sudo parted -l", desc: "Partition table info" },
        ],
      },
      {
        id: "disk-mount",
        title: "Mount & Unmount",
        commands: [
          { cmd: "sudo mount /dev/nvme0n1p7 /media/DEVELOPER", desc: "Manual mount" },
          { cmd: "sudo mount -t ntfs /dev/nvme0n1p7 /media/DEVELOPER", desc: "Mount NTFS manually" },
          { cmd: "sudo mount -a", desc: "Mount all fstab entries" },
          { cmd: "sudo umount /media/DEVELOPER", desc: "Unmount partition" },
          { cmd: "sudo umount -l /media/DEVELOPER", desc: "Lazy unmount (busy partition)" },
          { cmd: "sudo lsof /media/DEVELOPER", desc: "What is using the partition" },
        ],
      },
      {
        id: "disk-fstab",
        title: "fstab Auto-mount",
        commands: [
          { cmd: "sudo cp /etc/fstab /etc/fstab.backup", desc: "Backup fstab before editing" },
          { cmd: "sudo nano /etc/fstab", desc: "Edit fstab" },
          {
            cmd: "UUID=6E8C96DD8C969F61  /media/DEVELOPER  ntfs-3g  rw,nofail,uid=1000,gid=1000,umask=000,exec,windows_names,big_writes,async,noatime  0  0",
            desc: "NTFS partition fstab entry (full permissions)",
            tag: "tip",
          },
          { cmd: "sudo systemctl daemon-reload", desc: "Reload systemd after fstab change" },
          { cmd: "sudo mount -a", desc: "Test fstab without reboot" },
          { cmd: "sudo apt install -y ntfs-3g", desc: "Install NTFS driver" },
        ],
      },
      {
        id: "disk-systemd",
        title: "systemd Mount Dependencies",
        commands: [
          { cmd: "sudo nano /etc/systemd/system/media-DEVELOPER.mount", desc: "Create systemd mount unit" },
          {
            cmd: "[Unit]\nDescription=Mount DEVELOPER partition\n\n[Mount]\nWhat=/dev/disk/by-uuid/UUID\nWhere=/media/DEVELOPER\nType=ntfs-3g\nOptions=rw,nofail,uid=1000,gid=1000\n\n[Install]\nWantedBy=local-fs.target",
            desc: "systemd mount unit content",
          },
          { cmd: "sudo systemctl enable media-DEVELOPER.mount", desc: "Enable auto-mount on boot" },
          { cmd: "sudo mkdir -p /etc/systemd/system/docker.service.d", desc: "Create docker override dir" },
          {
            cmd: "[Unit]\nAfter=media-DEVELOPER.mount\nRequires=media-DEVELOPER.mount",
            desc: "Docker override — start after DEVELOPER mounted",
            tag: "tip",
          },
          { cmd: "sudo systemctl daemon-reload", desc: "Reload after changes" },
        ],
      },
      {
        id: "disk-structure",
        title: "DEVELOPER Folder Structure",
        commands: [
          {
            cmd: "mkdir -p /media/DEVELOPER/linux/{applications,packages,tools,cache,data}",
            desc: "Create organized directory structure",
          },
          {
            cmd: "mkdir -p /media/DEVELOPER/linux/applications/{nvm,docker,mongodb,aws-cli,vscode,postman,discord,android-sdk,android-avd,intellij,kvm}",
            desc: "Application directories",
          },
          {
            cmd: "mkdir -p /media/DEVELOPER/linux/packages/{npm-cache,pnpm-store,pip-cache,gradle-cache,maven-cache}",
            desc: "Package cache directories",
          },
          { cmd: "tree /media/DEVELOPER/linux/ -L 2", desc: "Verify structure" },
        ],
      },
    ],
  },
  {
    id: "dev-setup",
    title: "Dev Installations",
    icon: "⚙️",
    color: "#ec4899",
    desc: "Complete developer environment setup — Node, Docker, MongoDB, AWS CLI, tools",
    sections: [
      {
        id: "setup-system",
        title: "System Foundation",
        commands: [
          {
            cmd: "sudo apt update && sudo apt upgrade -y",
            desc: "Update system packages",
          },
          {
            cmd: "sudo apt install -y curl wget git build-essential ca-certificates gnupg lsb-release unzip zip tree htop net-tools libssl-dev",
            desc: "Essential build tools",
          },
          { cmd: "sudo apt install -y zsh && chsh -s $(which zsh)", desc: "Install + set Zsh as default" },
          {
            cmd: "sh -c \"$(curl -fsSL https://raw.githubusercontent.com/ohmyzsh/ohmyzsh/master/tools/install.sh)\"",
            desc: "Install Oh My Zsh",
          },
        ],
      },
      {
        id: "setup-node",
        title: "Node.js via NVM",
        commands: [
          { cmd: "export NVM_DIR='/media/DEVELOPER/linux/applications/nvm'", desc: "Set NVM dir to DEVELOPER" },
          {
            cmd: "curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.7/install.sh | bash",
            desc: "Install NVM",
          },
          { cmd: "nvm install --lts", desc: "Install LTS Node.js" },
          { cmd: "nvm use --lts && nvm alias default node", desc: "Use LTS + set as default" },
          { cmd: "npm config set cache /media/DEVELOPER/linux/packages/npm-cache", desc: "npm cache → DEVELOPER" },
          { cmd: "npm install -g pnpm pm2 typescript ts-node nodemon", desc: "Global CLI tools" },
          { cmd: "pnpm config set store-dir /media/DEVELOPER/linux/packages/pnpm-store", desc: "pnpm store → DEVELOPER" },
        ],
      },
      {
        id: "setup-docker",
        title: "Docker Engine",
        commands: [
          {
            cmd: "curl -fsSL https://download.docker.com/linux/ubuntu/gpg | sudo gpg --dearmor -o /etc/apt/keyrings/docker.gpg",
            desc: "Add Docker GPG key",
          },
          {
            cmd: "sudo apt install -y docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin",
            desc: "Install Docker",
          },
          { cmd: "sudo usermod -aG docker $USER", desc: "Run Docker without sudo" },
          {
            cmd: 'echo \'{"data-root": "/media/DEVELOPER/linux/applications/docker"}\' | sudo tee /etc/docker/daemon.json',
            desc: "Docker data → DEVELOPER",
            tag: "tip",
          },
          { cmd: "sudo systemctl enable docker && sudo systemctl restart docker", desc: "Enable + start Docker" },
          { cmd: "docker info | grep 'Docker Root Dir'", desc: "Verify Docker root dir" },
        ],
      },
      {
        id: "setup-mongodb",
        title: "MongoDB",
        commands: [
          {
            cmd: "curl -fsSL https://www.mongodb.org/static/pgp/server-7.0.asc | sudo gpg --dearmor -o /usr/share/keyrings/mongodb-server-7.0.gpg",
            desc: "Add MongoDB GPG key",
          },
          { cmd: "sudo apt install -y mongodb-org", desc: "Install MongoDB" },
          {
            cmd: "sudo nano /etc/mongod.conf",
            desc: "Set dbPath to /media/DEVELOPER/linux/applications/mongodb/data",
          },
          { cmd: "sudo systemctl enable mongod && sudo systemctl start mongod", desc: "Enable + start MongoDB" },
          { cmd: "mongosh --eval \"db.runCommand({ connectionStatus: 1 })\"", desc: "Verify connection" },
        ],
      },
      {
        id: "setup-aws",
        title: "AWS CLI",
        commands: [
          {
            cmd: "curl 'https://awscli.amazonaws.com/awscli-exe-linux-x86_64.zip' -o /tmp/awscliv2.zip && unzip /tmp/awscliv2.zip -d /tmp/",
            desc: "Download AWS CLI",
          },
          {
            cmd: "sudo /tmp/aws/install --install-dir /media/DEVELOPER/linux/applications/aws-cli --bin-dir /usr/local/bin",
            desc: "Install AWS CLI to DEVELOPER",
          },
          { cmd: "aws configure", desc: "Setup IAM credentials (region: ap-south-1)" },
          { cmd: "aws sts get-caller-identity", desc: "Verify AWS connection" },
        ],
      },
      {
        id: "setup-tools",
        title: "Dev Tools",
        commands: [
          { cmd: "sudo apt install -y fzf bat eza", desc: "fzf + bat + eza (better ls)" },
          { cmd: "sudo apt install -y nginx && sudo systemctl enable nginx", desc: "NGINX" },
          { cmd: "sudo apt install -y openjdk-21-jdk", desc: "Java 21 LTS" },
          {
            cmd: "sudo apt install -y pipx && export PIPX_HOME='/media/DEVELOPER/linux/applications/pipx'",
            desc: "pipx for Python tools",
          },
          { cmd: "pipx install httpie rich-cli", desc: "Install Python CLI tools" },
          { cmd: "npm install -g gh", desc: "GitHub CLI" },
        ],
      },
      {
        id: "setup-zshrc",
        title: "~/.zshrc Config",
        commands: [
          {
            cmd: "export NVM_DIR='/media/DEVELOPER/linux/applications/nvm'\n[ -s \"$NVM_DIR/nvm.sh\" ] && \\. \"$NVM_DIR/nvm.sh\"",
            desc: "NVM block in zshrc",
          },
          {
            cmd: "export ANDROID_HOME='/media/DEVELOPER/linux/applications/android-sdk'\nexport ANDROID_AVD_HOME='/media/DEVELOPER/linux/applications/android-avd'",
            desc: "Android SDK paths",
          },
          {
            cmd: "alias ls='eza --icons'\nalias ll='eza -la --icons --git'\nalias cat='batcat'\nalias gs='git status'\nalias dc='docker compose'\nalias dps='docker ps --format \"table {{.Names}}\\t{{.Status}}\\t{{.Ports}}\"'",
            desc: "Useful shell aliases",
          },
          { cmd: "alias dev='cd /media/vikash/DevZone'", desc: "Project shortcut" },
        ],
      },
    ],
  },
  {
    id: "nginx",
    title: "NGINX",
    icon: "🌐",
    color: "#06b6d4",
    desc: "NGINX config, reverse proxy, SSL, server blocks & common patterns",
    sections: [
      {
        id: "nginx-basic",
        title: "Basic Commands",
        commands: [
          { cmd: "sudo nginx -t", desc: "Test config syntax" },
          { cmd: "sudo nginx -s reload", desc: "Reload config without restart" },
          { cmd: "sudo systemctl restart nginx", desc: "Full restart" },
          { cmd: "sudo systemctl status nginx", desc: "Check status" },
          { cmd: "sudo tail -f /var/log/nginx/error.log", desc: "Follow error logs" },
          { cmd: "sudo tail -f /var/log/nginx/access.log", desc: "Follow access logs" },
        ],
      },
      {
        id: "nginx-proxy",
        title: "Reverse Proxy Config",
        commands: [
          {
            cmd: "server {\n  listen 80;\n  server_name myapp.com;\n\n  location / {\n    proxy_pass http://localhost:3000;\n    proxy_http_version 1.1;\n    proxy_set_header Upgrade $http_upgrade;\n    proxy_set_header Connection 'upgrade';\n    proxy_set_header Host $host;\n    proxy_cache_bypass $http_upgrade;\n  }\n}",
            desc: "Basic reverse proxy for Node.js app",
            tag: "tip",
          },
        ],
      },
      {
        id: "nginx-ssl",
        title: "SSL with Certbot",
        commands: [
          { cmd: "sudo apt install -y certbot python3-certbot-nginx", desc: "Install Certbot" },
          { cmd: "sudo certbot --nginx -d yourdomain.com", desc: "Auto SSL setup" },
          { cmd: "sudo certbot renew --dry-run", desc: "Test cert renewal" },
          { cmd: "sudo certbot renew", desc: "Renew certificates" },
        ],
      },
    ],
  },
  {
    id: "pm2",
    title: "PM2",
    icon: "⚡",
    color: "#84cc16",
    desc: "Node.js process manager — start, stop, monitor, logs & ecosystem config",
    sections: [
      {
        id: "pm2-basic",
        title: "Basic Commands",
        commands: [
          { cmd: "pm2 start app.js --name myapp", desc: "Start process with name" },
          { cmd: "pm2 start npm --name myapp -- start", desc: "Start npm script" },
          { cmd: "pm2 stop myapp", desc: "Stop process" },
          { cmd: "pm2 restart myapp", desc: "Restart process" },
          { cmd: "pm2 delete myapp", desc: "Remove from PM2" },
          { cmd: "pm2 list", desc: "List all processes" },
          { cmd: "pm2 status", desc: "Detailed status" },
          { cmd: "pm2 logs myapp", desc: "Process logs" },
          { cmd: "pm2 logs myapp --lines 100", desc: "Last 100 log lines" },
          { cmd: "pm2 monit", desc: "Live dashboard" },
        ],
      },
      {
        id: "pm2-ecosystem",
        title: "Ecosystem File",
        commands: [
          { cmd: "pm2 init", desc: "Generate ecosystem.config.js" },
          { cmd: "pm2 start ecosystem.config.js", desc: "Start from ecosystem file" },
          { cmd: "pm2 save", desc: "Save process list" },
          { cmd: "pm2 startup", desc: "Generate startup script" },
          { cmd: "pm2 resurrect", desc: "Restore saved processes" },
          {
            cmd: "module.exports = {\n  apps: [{\n    name: 'api',\n    script: 'dist/index.js',\n    instances: 'max',\n    exec_mode: 'cluster',\n    env: { NODE_ENV: 'production' }\n  }]\n}",
            desc: "Cluster mode ecosystem config",
            tag: "tip",
          },
        ],
      },
    ],
  },
];

// ─── DOCKER COMMUNICATION GUIDE ───────────────────────────────────
export interface DockerCommunicationExample {
  title: string;
  desc: string;
  steps: {
    step: string;
    cmd: string;
    explain: string;
  }[];
  compose: string;
}

export const dockerCommunicationExamples: DockerCommunicationExample[] = [
  {
    title: "phpMyAdmin + MySQL",
    desc: "Two containers on same network — phpMyAdmin talks to MySQL using container name as hostname",
    steps: [
      {
        step: "1. Network banao",
        cmd: "docker network create db-network",
        explain: "Custom bridge network — dono containers isme rahenge"
      },
      {
        step: "2. MySQL start karo",
        cmd: "docker run -d --name mysql-dev --network db-network --user 1000:1000 -e MYSQL_ROOT_PASSWORD=root -e MYSQL_DATABASE=devdb -p 3306:3306 -v mysql-data:/var/lib/mysql mysql:8",
        explain: "Container name 'mysql-dev' = hostname jo phpMyAdmin use karega"
      },
      {
        step: "3. phpMyAdmin start karo",
        cmd: "docker run -d --name phpmyadmin --network db-network -e PMA_HOST=mysql-dev -e PMA_PORT=3306 -p 8081:80 phpmyadmin:latest",
        explain: "PMA_HOST=mysql-dev — yahi container name DNS ki tarah kaam karta hai"
      },
      {
        step: "4. Verify connection",
        cmd: "docker exec phpmyadmin ping mysql-dev",
        explain: "Same network pe containers naam se ping kar sakte hain"
      }
    ],
    compose: `version: '3.8'

services:
  mysql:
    image: mysql:8.0
    container_name: mysql-dev
    restart: unless-stopped
    user: "1000:1000"
    environment:
      MYSQL_ROOT_PASSWORD: root
      MYSQL_DATABASE: devdb
    volumes:
      - mysql-data:/var/lib/mysql
    networks:
      - db-network

  phpmyadmin:
    image: phpmyadmin:latest
    container_name: phpmyadmin
    restart: unless-stopped
    ports:
      - "8081:80"
    environment:
      PMA_HOST: mysql       # ← mysql service ka naam
      PMA_PORT: 3306
      PMA_USER: root
      PMA_PASSWORD: root
    depends_on:
      - mysql
    networks:
      - db-network

volumes:
  mysql-data:

networks:
  db-network:
    driver: bridge`
  },
  {
    title: "Node.js API + MongoDB",
    desc: "MERN backend container connects to MongoDB container via service name",
    steps: [
      {
        step: "1. Network",
        cmd: "docker network create mern-network",
        explain: "Isolated network for MERN stack"
      },
      {
        step: "2. MongoDB",
        cmd: "docker run -d --name mongodb --network mern-network -v mongo-data:/data/db mongo:7",
        explain: "Container name 'mongodb' = hostname"
      },
      {
        step: "3. Node API",
        cmd: "docker run -d --name api --network mern-network -e MONGO_URI=mongodb://mongodb:27017/devdb -p 5000:5000 myapi:latest",
        explain: "MONGO_URI mein 'mongodb' = container name as hostname — localhost nahi!"
      }
    ],
    compose: `version: '3.8'

services:
  mongodb:
    image: mongo:7
    container_name: mongodb
    volumes:
      - mongo-data:/data/db
    networks:
      - mern-network

  api:
    build: ./backend
    container_name: api
    ports:
      - "5000:5000"
    environment:
      MONGO_URI: mongodb://mongodb:27017/devdb
      # ↑ 'mongodb' = service name above, not localhost!
    depends_on:
      - mongodb
    networks:
      - mern-network

volumes:
  mongo-data:

networks:
  mern-network:`
  }
];

export interface LightweightImage {
  use: string;
  heavy: string;
  heavySize: string;
  light: string;
  lightSize: string;
  cmd: string;
  note: string;
}

export const lightweightImages: LightweightImage[] = [
  { use: "Node.js", heavy: "node:20", heavySize: "~1.1GB", light: "node:20-alpine", lightSize: "~130MB", cmd: "FROM node:20-alpine", note: "Alpine = musl libc, bare minimum. Production ke liye best." },
  { use: "Node.js (secure)", heavy: "node:20-alpine", heavySize: "~130MB", light: "node:20-slim", lightSize: "~220MB", note: "Slim = Debian-based, native modules ke liye better", cmd: "FROM node:20-slim" },
  { use: "Python", heavy: "python:3.12", heavySize: "~1.0GB", light: "python:3.12-alpine", lightSize: "~55MB", cmd: "FROM python:3.12-alpine", note: "Alpine pe C extensions compile nahi hoti — slim prefer karo" },
  { use: "MySQL", heavy: "mysql:8", heavySize: "~600MB", light: "mysql:8.0", lightSize: "~600MB", cmd: "docker run mysql:8.0", note: "MySQL ka koi official alpine nahi — MariaDB alpine use karo" },
  { use: "MySQL alternative", heavy: "mysql:8", heavySize: "~600MB", light: "mariadb:11-lts", lightSize: "~380MB", cmd: "docker run mariadb:11-lts", note: "MySQL compatible, 40% lighter. phpMyAdmin ke saath works." },
  { use: "MongoDB", heavy: "mongo:7", heavySize: "~750MB", light: "mongo:7.0", lightSize: "~750MB", cmd: "docker run mongo:7.0", note: "No alpine. Use --wiredTigerCacheSizeGB 0.25 to reduce RAM" },
  { use: "Nginx", heavy: "nginx:latest", heavySize: "~190MB", light: "nginx:alpine", lightSize: "~42MB", cmd: "FROM nginx:alpine", note: "75% smaller. Production reverse proxy ke liye use karo." },
  { use: "Redis", heavy: "redis:7", heavySize: "~130MB", light: "redis:7-alpine", lightSize: "~30MB", cmd: "docker run redis:7-alpine", note: "Session/cache ke liye — alpine perfectly fine hai" },
  { use: "phpMyAdmin", heavy: "phpmyadmin:latest", heavySize: "~500MB", light: "phpmyadmin:5-fpm-alpine", lightSize: "~85MB", cmd: "docker run phpmyadmin:5-fpm-alpine", note: "FPM alpine version — needs nginx frontend but 6x lighter" },
  { use: "phpMyAdmin (easy)", heavy: "phpmyadmin:latest", heavySize: "~500MB", light: "phpmyadmin:5.2-apache", lightSize: "~500MB", cmd: "docker run phpmyadmin:5.2-apache", note: "Pin version instead of latest — predictable deploys" },
  { use: "PostgreSQL", heavy: "postgres:16", heavySize: "~430MB", light: "postgres:16-alpine", lightSize: "~240MB", cmd: "docker run postgres:16-alpine", note: "45% smaller. Most reliable alpine DB image." },
  { use: "Ubuntu base", heavy: "ubuntu:24.04", heavySize: "~80MB", light: "alpine:3.19", lightSize: "~8MB", cmd: "FROM alpine:3.19", note: "Scripts/tools ke liye. Alpine = 10x smaller than Ubuntu." },
  { use: "Scratch (smallest)", heavy: "alpine:3.19", heavySize: "~8MB", light: "scratch", lightSize: "0MB", cmd: "FROM scratch", note: "Go binary ke liye only — no shell, no OS at all.", },
];
