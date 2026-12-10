import employeeService from "../services/employeeService.js";

async function getAllEmployees(req, res) {
  const employees = await employeeService.getAllEmployees();
  res.status(200).json(employees);
}

export default { getAllEmployees };
