# VISION Assignment - Simple CRUD for Employee Management System

## Stack

- **Backend**: C# / .NET 10.0 / ASP.NET Core
- **Database**: PostgreSQL
- **Frontend**: HTML / CSS / JS

## Setup and Run (WSL Ubuntu)

```bash
# 1. Run the automated setup script to install .NET and dependencies
chmod +x setup.sh && ./setup.sh

# 2. Update your terminal session
source ~/.bashrc

# 3. Ensure PostgreSQL is running and update connection string in appsettings.json
sudo service postgresql start

# 4. FIX: Set PostgreSQL password for 'postgres' user
sudo -u postgres psql -c "ALTER USER postgres PASSWORD 'postgres';"

# 5. Run the application
dotnet run
```

### Access URLs
- **Main Dashboard**: [http://localhost:5000](http://localhost:5000) (Redirects to index.html)
- **API Documentation**: [http://localhost:5000/swagger](http://localhost:5000/swagger)

## API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/employees` | Get all employees |
| `GET` | `/api/employees/{id}` | Get employee by ID |
| `POST` | `/api/employees` | Create new employee (Returns "insert success" + data) |
| `PUT` | `/api/employees/{id}` | Update existing employee (Returns "update success" + data) |
| `DELETE` | `/api/employees/{id}` | Remove an employee (Returns "remove success") |