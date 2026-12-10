import employeeRepository from "../repositories/employeeRepository.js";

async function getAllEmployees() {
  return employeeRepository.findAll();
}

export default { getAllEmployees };
