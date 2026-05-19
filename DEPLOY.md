# Deploying to Beryl-AX (Optimized Workflow)

Because the router has limited CPU and RAM, building the project directly on the router can be slow or cause freezes. The **most efficient** way to deploy is to build on your computer and move the results to the router.

## 1. Build on your Computer (PC/Mac/Linux)

1.  **Install dependencies:**
    ```bash
    npm install
    ```
2.  **Build the project:**
    ```bash
    npm run build
    ```
    *This creates a `.next/standalone` folder which contains only the files needed to run the app.*

3.  **Prepare the deployment package:**
    - Create a zip of the following files/folders:
      - `.next/standalone`
      - `.next/static` (Copy this *into* `.next/standalone/.next/static`)
    
    *Simplified Command (Linux/Mac):*
    ```bash
    cp -r .next/static .next/standalone/.next/
    zip -r deployment.zip .next/standalone
    ```

## 2. Transfer and Run on the Router

1.  **Move `deployment.zip` to your USB drive** (e.g., via SFTP or physically plugging it in).
2.  **SSH into the router** and navigate to your USB drive:
    ```bash
    cd /tmp/mountd/disk1_part1/pineapple
    unzip deployment.zip
    cd .next/standalone
    ```
3.  **Start the server:**
    ```bash
    # Run using the Entware node version
    PORT=8080 node server.js
    ```

## Why this is better:
- **0% Build Overhead:** No more freezing during `npm install` or `npm build`.
- **Tiny Footprint:** The standalone folder is much smaller than the full project.
- **Reliability:** Production-ready assets are guaranteed to work the same as on your PC.
