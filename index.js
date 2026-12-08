const http = require("http");

const htmlContent = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Production Dashboard</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; }
        body { display: flex; background: #f4f6f9; color: #333; height: 100vh; overflow: hidden; }
        
        /* Sidebar Styling */
        .sidebar { width: 260px; background: #1e1e2f; color: #fff; padding: 20px; display: flex; flex-direction: column; }
        .sidebar h2 { font-size: 20px; margin-bottom: 30px; text-align: center; color: #4fc3f7; letter-spacing: 1px; }
        .sidebar a { color: #b0bec5; text-decoration: none; padding: 12px 15px; margin-bottom: 8px; border-radius: 6px; display: block; transition: 0.3s; }
        .sidebar a:hover, .sidebar a.active { background: #00bcd4; color: #fff; font-weight: bold; }
        
        /* Main Content Styling */
        .main-content { flex: 1; display: flex; flex-direction: column; overflow-y: auto; }
        header { background: #fff; padding: 20px 40px; display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #e0e0e0; }
        header h1 { font-size: 24px; color: #2c3e50; }
        .status-indicator { display: flex; align-items: center; gap: 8px; font-weight: 600; color: #2e7d32; background: #e8f5e9; padding: 6px 14px; border-radius: 20px; }
        .pulse { width: 10px; height: 10px; background: #4caf50; border-radius: 50%; box-shadow: 0 0 0 0 rgba(76, 175, 80, 0.7); animation: pulsing 1.5s infinite; }
        
        /* Dashboard Container Layout */
        .container { padding: 40px; max-width: 1200px; width: 100%; margin: 0 auto; }
        .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 25px; margin-bottom: 40px; }
        .card { background: #fff; padding: 25px; border-radius: 10px; box-shadow: 0 4px 6px rgba(0,0,0,0.05); border-left: 5px solid #00bcd4; }
        .card h3 { font-size: 14px; color: #78909c; text-transform: uppercase; margin-bottom: 10px; }
        .card p { font-size: 28px; font-weight: bold; color: #37474f; }
        
        /* Table Layout */
        .table-section { background: #fff; padding: 30px; border-radius: 10px; box-shadow: 0 4px 6px rgba(0,0,0,0.05); }
        .table-section h2 { font-size: 18px; margin-bottom: 20px; color: #2c3e50; }
        table { width: 100%; border-collapse: collapse; text-align: left; }
        th, td { padding: 14px 20px; border-bottom: 1px solid #cfd8dc; }
        th { background: #f8f9fa; color: #546e7a; font-weight: 600; }
        tr:hover { background: #f1f5f9; }

        @keyframes pulsing {
            0% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(76, 175, 80, 0.7); }
            70% { transform: scale(1); box-shadow: 0 0 0 10px rgba(76, 175, 80, 0); }
            100% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(76, 175, 80, 0); }
        }
    </style>
</head>
<body>

    <!-- Sidebar Navigation Drawer -->
    <div class="sidebar">
        <h2>TrendPilot Engine</h2>
        <a href="#" class="active">Overview</a>
        <a href="#">Analytics</a>
        <a href="#">Deployments</a>
        <a href="#">System Health</a>
        <a href="#">Settings</a>
    </div>

    <!-- Main Section -->
    <div class="main-content">
        <header>
            <h1>Application Metrics</h1>
            <div class="status-indicator">
                <div class="pulse"></div>
                Live Production Container
            </div>
        </header>

        <div class="container">
            <!-- Cards Grid Component -->
            <div class="grid">
                <div class="card" style="border-left-color: #4caf50;">
                    <h3>Pipeline Status</h3>
                    <p>Passing</p>
                </div>
                <div class="card" style="border-left-color: #2196f3;">
                    <h3>Active Users</h3>
                    <p>1,248</p>
                </div>
                <div class="card" style="border-left-color: #ff9800;">
                    <h3>Server Load</h3>
                    <p>12.4 %</p>
                </div>
                <div class="card" style="border-left-color: #9c27b0;">
                    <h3>Container Memory</h3>
                    <p>42 MB</p>
                </div>
            </div>

            <!-- Table Component -->
            <div class="table-section">
                <h2>Recent Build Event Triggers</h2>
                <table>
                    <thead>
                        <tr>
                            <th>Workflow Event</th>
                            <th>Triggered By</th>
                            <th>Status Code</th>
                            <th>Duration</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td><strong>ci: update ssh connection...</strong></td>
                            <td>AbdulSami2005</td>
                            <td style="color: #2e7d32; font-weight: bold;">Success</td>
                            <td>54s</td>
                        </tr>
                        <tr>
                            <td>fix: repair yaml indentation...</td>
                            <td>AbdulSami2005</td>
                            <td style="color: #c62828; font-weight: bold;">Failed</td>
                            <td>1m 26s</td>
                        </tr>
                        <tr>
                            <td>merge: integrate remote config</td>
                            <td>AbdulSami2005</td>
                            <td style="color: #2e7d32; font-weight: bold;">Success</td>
                            <td>50s</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    </div>

</body>
</html>
`;

http.createServer((req, res) => {
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end(htmlContent);
}).listen(3000);

console.log("Dashboard UI server running smoothly on port 3000");
