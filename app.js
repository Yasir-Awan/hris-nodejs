
const express = require('express');
const app = express();

// This allows us to read JSON data sent to our API
app.use(express.json());

// ROUTE: The Home Page
app.get('/', (req, res) => {
    res.send('Welcome to the HRIS API');
});

// ROUTE: A sample API endpoint (Like employee_details.php?id=1)
app.get('/api/employee', (req, res) => {
    const employeeId = req.query.id; // This is like $_GET['id']
    
    // For now, we return dummy data
    res.json({
        success: true,
        data: {
            id: employeeId || 0,
            name: "New Learner",
            project: "HRIS"
        }
    });
});

// Set the port and start the server
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`HRIS app is running at http://localhost:${PORT}`);
    console.log('Press CTRL+C to stop the server');
});
