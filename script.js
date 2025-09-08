let USERS = {
  admin: [{ name: "admin", employee_id: "ER2005", password: "admin" }],
  user: [
    { id: 0, name: "tanmayie", employee_id: "EMP000", password: "tanmayie" },
    {
      id: 1,
      employee_id: "EMP001",
      name: "Nicholas Swatz",
      email: "nicholasswatz@gmail.com",
      department: "Creative",
      position: "Project Manager",
      phone: "+1 (555) 123-4567",
      address: "123 Main Street, Apt 4B",
      city: "San Francisco",
      zipcode: "94105",
      dob: "1988-09-26",
      hire_date: "2023-01-05",
      password: "vishnu",
    },
    {
      id: 2,
      employee_id: "EMP002",
      name: "Alice Johnson",
      email: "alicejohnson@gmail.com",
      department: "HR",
      position: "HR Manager",
      phone: "+1 (555) 234-5678",
      address: "456 Oak Avenue",
      city: "New York",
      zipcode: "10001",
      dob: "1990-12-10",
      hire_date: "2022-03-15",
      password:'vishnu'
    },
    {
      id: 3,
      employee_id: "EMP003",
      name: "Bob Brown",
      email: "bobbrown@gmail.com",
      department: "IT",
      position: "Software Engineer",
      phone: "+1 (555) 345-6789",
      address: "789 Pine Street",
      city: "Chicago",
      zipcode: "60601",
      dob: "1985-05-20",
      hire_date: "2021-11-30",
    },
    {
      id: 4,
      employee_id: "EMP004",
      name: "Sarah Wilson",
      email: "sarahwilson@gmail.com",
      department: "Finance",
      position: "Financial Analyst",
      phone: "+1 (555) 456-7890",
      address: "321 Elm Street",
      city: "New York",
      zipcode: "10002",
      dob: "1992-08-15",
      hire_date: "2023-06-20",
    },
  ],
};

////////////////////////LOCAL STORAGE///////////////////////////
const LS = {
  get(key, fallback = null) {
    try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; }
    catch (e) { console.warn('LS.get parse error:', key, e); return fallback; }
  },
  set(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); return true; }
    catch (e) { console.error('LS.set error:', key, e); return false; }
  },
  remove(key) { localStorage.removeItem(key); },
  has(key) { return localStorage.getItem(key) !== null; }
};

(function bootstrapData() {
  if (!LS.has('USERS')) {
    const seed = USERS; // your current USERS object
    LS.set('USERS', seed);
  }
})();
function getUsers() {
  return LS.get('USERS', { admin: [], user: [] });
}
function setUsers(nextUsers) {
  return LS.set('USERS', nextUsers);
}

function getCurrentUserFromLS() {
  const pointer = LS.get('currentUser', null);
  if (!pointer || !pointer.role || !pointer.employee_id) return null;

  const db = getUsers();                            // canonical USERS
  const list = db[pointer.role] || [];
  const user = list.find(u => u.employee_id === pointer.employee_id) || null;
  return user ? { ...user, loginTime: pointer.loginTime || null } : null;
}

function isUserLoggedIn() {
  const pointer = LS.get('currentUser', null);
  return !!(pointer && pointer.employee_id);
}

function getLoggedInUser() {
  return getCurrentUserFromLS();
}

function clearUserSession() {
  LS.remove('currentUser');
  LS.remove('USERS');
}

////////////////////////LOCAL STORAGE/////////////////////////// END
// For Login Form
const errorBox = document.getElementById("loginError");
function loginSubmit (e) {
  e.preventDefault();

  const role = document.getElementById("role").value;
  const empId = document.getElementById("employee_id").value.trim();
  const password = document.getElementById("password").value.trim();

  if (!role || !empId || !password) {
    alert("Please fill all fields!");
    return;
  }
  const person = (USERS[role] || []).find(u =>
    u.employee_id === empId && u.password === password
  );
  
  if (!person) {
    errorBox.classList.remove("d-none");
    return;
  }
  
  // Show success message
  alert(
    `Welcome ${person.name}!\nEmployee ID: ${person.employee_id}\nRedirecting to ${role} dashboard...`
  );
  
  LS.set('currentUser', {
    role,
    employee_id: person.employee_id,
    loginTime: new Date().toISOString()
  });
  // ✅ Redirect with proper delay
  setTimeout(() => {
    if (role === "admin") {
      window.location.href = "admin.html"; // Removed leading slash
    } else if (role === "user") {
      console.log("heloooo")
      window.location.href = "user.html"; // Removed leading slash
    }
  }, 500);
};
//LOG OUT
function handleLogOut(){
  clearUserSession();
  window.location.href='login.html';
}

//USER INFO DISPLAY
// Main function to display logged-in user's profile
function displayUserProfile() {
  console.log("Displaying user profile from session...");

  const user= getLoggedInUser();
  if(!user){
    alert("User does'nt exit!! Please Login!!");
    window.location.href='login.html';
  }
  // Update profile header
  const userNameEl = document.getElementById("userName");
  const userPositionEl = document.getElementById("userPosition");
  const userDepartmentEl = document.getElementById("userDepartment");
  const userHireDateEl = document.getElementById("userHireDate");

  if (userNameEl) userNameEl.textContent = safeDisplay(user.name);
  if (userPositionEl) userPositionEl.textContent = safeDisplay(user.position);
  if (userDepartmentEl)
    userDepartmentEl.textContent = safeDisplay(user.department);
  if (userHireDateEl) userHireDateEl.textContent = formatDate(user.hire_date);

  // Update Personal Information card
  const personalInfo = document.getElementById("personalInfo");
  if (personalInfo) {
    personalInfo.innerHTML = `
        <div class="row mb-2">
          <div class="col-sm-5"><strong>Employee ID:</strong></div>
          <div class="col-sm-7">${safeDisplay(user.employee_id)}</div>
        </div>
        <div class="row mb-2">
          <div class="col-sm-5"><strong>Full Name:</strong></div>
          <div class="col-sm-7">${safeDisplay(user.name)}</div>
        </div>
        <div class="row mb-2">
          <div class="col-sm-5"><strong>Email:</strong></div>
          <div class="col-sm-7">${safeDisplay(user.email)}</div>
        </div>
        <div class="row mb-2">
          <div class="col-sm-5"><strong>Phone:</strong></div>
          <div class="col-sm-7">${safeDisplay(user.phone)}</div>
        </div>
        <div class="row mb-0">
          <div class="col-sm-5"><strong>Date of Birth:</strong></div>
          <div class="col-sm-7">${formatDate(user.dob)}</div>
        </div>
      `;
  }

  // Update Work Information card
  const workInfo = document.getElementById("workInfo");
  if (workInfo) {
    workInfo.innerHTML = `
        <div class="row mb-2">
          <div class="col-sm-5"><strong>Department:</strong></div>
          <div class="col-sm-7">${safeDisplay(user.department)}</div>
        </div>
        <div class="row mb-2">
          <div class="col-sm-5"><strong>Position:</strong></div>
          <div class="col-sm-7">${safeDisplay(user.position)}</div>
        </div>
        <div class="row mb-2">
          <div class="col-sm-5"><strong>Employee ID:</strong></div>
          <div class="col-sm-7">${safeDisplay(user.employee_id)}</div>
        </div>
        <div class="row mb-2">
          <div class="col-sm-5"><strong>Hire Date:</strong></div>
          <div class="col-sm-7">${formatDate(user.hire_date)}</div>
        </div>
        <div class="row mb-2">
          <div class="col-sm-5"><strong>Login Time:</strong></div>
          <div class="col-sm-7">${new Date(
            user.loginTime
          ).toLocaleString()}</div>
        </div>
        <div class="row mb-0">
          <div class="col-sm-5"><strong>Status:</strong></div>
          <div class="col-sm-7"><span class="badge bg-success">Active</span></div>
        </div>
      `;
  }

  // Update Address Information card
  const addressInfo = document.getElementById("addressInfo");
  if (addressInfo) {
    addressInfo.innerHTML = `
        <div class="row">
          <div class="col-md-6">
            <div class="row mb-2">
              <div class="col-sm-4"><strong>Street:</strong></div>
              <div class="col-sm-8">${safeDisplay(user.address)}</div>
            </div>
            <div class="row mb-2">
              <div class="col-sm-4"><strong>City:</strong></div>
              <div class="col-sm-8">${safeDisplay(user.city)}</div>
            </div>
          </div>
          <div class="col-md-6">
            <div class="row mb-2">
              <div class="col-sm-4"><strong>State:</strong></div>
              <div class="col-sm-8">N/A</div>
            </div>
            <div class="row mb-2">
              <div class="col-sm-4"><strong>Zip Code:</strong></div>
              <div class="col-sm-8">${safeDisplay(user.zipcode)}</div>
            </div>
          </div>
        </div>
      `;
  }

  // Update welcome message in sidebar
  const welcomeMsg = document.querySelector(".sidebar h6");
  if (welcomeMsg) {
    welcomeMsg.innerHTML = `Welcome, ${user.name}!`;
  }
}
// Add this to your script.js (place near the end, after displayUserProfile is defined)
(function initUserTabs() {
  const p = location.pathname.toLowerCase();
  if (!(p.endsWith('/user.html') || p.endsWith('user.html'))) return;

  // Wire all tab links to trigger displayUserProfile when Profile tab is shown
  const tabLinks = document.querySelectorAll('a[data-bs-toggle="tab"]');
  tabLinks.forEach(link => {
    link.addEventListener('shown.bs.tab', (e) => {
      const target = e.target.getAttribute('href');
      console.log('Tab switched to:', target);
      if (target === '#profile' && typeof displayUserProfile === 'function') {
        displayUserProfile();
        console.log('displayUserProfile called');
      }
    });
  });

  // Call displayUserProfile once on page load for initial render
  if (typeof displayUserProfile === 'function') {
    displayUserProfile();
    console.log('displayUserProfile called on page load');
  }
})();

//helpers
function formatDate(dateString) {
  if (!dateString) return "N/A";
  try {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  } catch (e) {
    return "N/A";
  }
}
function safeDisplay(value) {
  return value ? value : "N/A";
}

//For PEOPLE in Admin

//VIEW in people
function viewEmployee(employeeId) {
  const employee = USERS["user"].find((emp) => emp.id === employeeId);
  if (!employee) return;

  document.getElementById("employeeName").textContent = safeDisplay(
    employee.name
  );
  document.getElementById("employeePosition").textContent = safeDisplay(
    employee.position
  );
  document.getElementById("employeeId").textContent = safeDisplay(
    employee.employee_id
  );
  document.getElementById("employeeFullName").textContent = safeDisplay(
    employee.name
  );
  document.getElementById("employeePhone").textContent = safeDisplay(
    employee.phone
  );
  document.getElementById("employeeEmail").textContent = safeDisplay(
    employee.email
  );
  document.getElementById("employeeAddress").textContent = safeDisplay(
    employee.address
  );
  document.getElementById("employeeCity").textContent = safeDisplay(
    employee.city
  );
  document.getElementById("employeeZipcode").textContent = safeDisplay(
    employee.zipcode
  );
  document.getElementById("employeeDepartment").textContent = safeDisplay(
    employee.department
  );

  const dobFormatted = employee.dob
    ? new Date(employee.dob).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "N/A";

  const hireDateFormatted = employee.hire_date
    ? new Date(employee.hire_date).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "N/A";

  document.getElementById("employeeDob").textContent = dobFormatted;
  document.getElementById("employeeHireDate").textContent = hireDateFormatted;
  document.getElementById("employeePositionDetail").textContent = safeDisplay(
    employee.position
  );
  //show modal
  const modal = new bootstrap.Modal(document.getElementById("employeeModal"));
  modal.show();
}

// For Employee table
function populateEmployeeTable(employeeList = USERS["user"]) {
  const tableBody = document.getElementById("employeeTableBody");
  tableBody.innerHTML = "";

  employeeList.forEach((employee) => {
    const row = `
        <tr>
          <td>
            <div class="d-flex align-items-center">
              
              <div>
                <div class="fw-bold">${safeDisplay(employee.name)}</div>
                <small class="text-muted">${safeDisplay(employee.email)}</small>
              </div>
            </div>
          </td>
          <td><span class="badge bg-info">${safeDisplay(
            employee.employee_id
          )}</span></td>
          <td>${safeDisplay(employee.department)}</td>
          <td><button class="btn btn-sm btn-outline-primary me-1" onclick="viewEmployee(${
            employee.id
          })" title="View Details">
          <i class="fas fa-eye"></i>
        </button>
        <button class="btn btn-sm btn-outline-secondary me-1" onclick="editEmployee(${
          employee.id
        })" title="Edit Employee">
          <i class="fas fa-edit"></i>
        </button>
        <button class="btn btn-sm btn-outline-danger" onclick="deleteEmployee(${
          employee.id
        })" title="Delete Employee">
          <i class="fas fa-trash"></i>
        </button>
      </td>
    </tr>
  `;
    tableBody.innerHTML += row;
  });
}

//EDIT Employee
function editEmployee(employeeId) {
  const employee = USERS["user"].find((emp) => emp.id === employeeId);
  if (!employee) {
    alert("Employee not found!");
    return;
  }
  populateEditForm(employee);

  // Show edit modal
  const editModal = new bootstrap.Modal(
    document.getElementById("editEmployeeModal")
  );
  editModal.show();
}
function populateEditForm(employee) {
  document.getElementById("editEmployeeId").value = employee.id;
  document.getElementById("editEmployeeName").value = employee.name || "";
  document.getElementById("editEmployeeEmail").value = employee.email || "";
  document.getElementById("editEmployeePhone").value = employee.phone || "";
  document.getElementById("editEmployeeAddress").value = employee.address || "";
  document.getElementById("editEmployeeCity").value = employee.city || "";
  document.getElementById("editEmployeeZipcode").value = employee.zipcode || "";
  document.getElementById("editEmployeeDepartment").value =
    employee.department || "";
  document.getElementById("editEmployeePosition").value =
    employee.position || "";
  document.getElementById("editEmployeeDob").value = employee.dob || "";
  document.getElementById("editEmployeeHireDate").value =
    employee.hire_date || "";
}
// Saving changes in EDIT form

// Function to save employee changes after form submission
function saveEmployeeChanges(event) {
  event.preventDefault();

  const employeeId = parseInt(document.getElementById("editEmployeeId").value);
  const employeeIndex = USERS["user"].findIndex((emp) => emp.id === employeeId);

  if (employeeIndex !== -1) {
    // Update employee data in the array
    USERS["user"][employeeIndex] = {
      ...USERS["user"][employeeIndex],
      name: document.getElementById("editEmployeeName").value,
      email: document.getElementById("editEmployeeEmail").value,
      phone: document.getElementById("editEmployeePhone").value,
      address: document.getElementById("editEmployeeAddress").value,
      city: document.getElementById("editEmployeeCity").value,
      zipcode: document.getElementById("editEmployeeZipcode").value,
      department: document.getElementById("editEmployeeDepartment").value,
      position: document.getElementById("editEmployeePosition").value,
      dob: document.getElementById("editEmployeeDob").value,
      hire_date: document.getElementById("editEmployeeHireDate").value,
    };

    // Hide edit modal
    const modal = bootstrap.Modal.getInstance(
      document.getElementById("editEmployeeModal")
    );
    modal.hide();

    // Refresh employee table to show updated data
    populateEmployeeTable();

    // Show success notification
    showSuccessNotification("Employee details updated successfully!");

    console.log("Employee updated:", USERS["user"][employeeIndex]);
  } else {
    alert("Failed to update: Employee not found");
  }
}

// Function to show success notifications
function showSuccessNotification(message) {
  // Create notification element
  const notification = document.createElement("div");
  notification.className =
    "alert alert-success alert-dismissible position-fixed";
  notification.style.cssText =
    "top: 20px; right: 20px; z-index: 9999; min-width: 300px;";
  notification.innerHTML = `
      <i class="fas fa-check-circle me-2"></i>${message}
      <button type="button" class="btn-close" onclick="this.parentElement.remove()"></button>
    `;

  document.body.appendChild(notification);

  // Auto remove after 3 seconds
  setTimeout(() => {
    if (notification.parentNode) {
      notification.remove();
    }
  }, 3000);
}

//DELETE EMPLOYEEE
function deleteEmployee(employeeId) {
  const employee = USERS["user"].find((emp) => emp.id === employeeId);
  if (!employee) {
    alert("Employee not found!");
    return;
  }

  // Custom confirmation modal for better UX
  showDeleteConfirmation(employee);
}
//Modal shown confirmation
function showDeleteConfirmation(employee) {
  const confirmationHtml = `
      <div class="modal fade" id="deleteConfirmModal" tabindex="-1">
        <div class="modal-dialog">
          <div class="modal-content">
            <div class="modal-header bg-danger text-white">
              <h5 class="modal-title">
                <i class="fas fa-exclamation-triangle me-2"></i>Confirm Delete
              </h5>
              <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
            </div>
            <div class="modal-body">
              <div class="text-center">
                <i class="fas fa-user-times fa-3x text-danger mb-3"></i>
                <h6>Are you sure you want to delete this employee?</h6>
                <div class="alert alert-warning mt-3">
                  <strong>Employee:</strong> ${employee.name}<br>
                  <strong>ID:</strong> ${employee.employee_id}<br>
                  <strong>Department:</strong> ${employee.department}
                </div><p class="text-muted">This action cannot be undone.</p>
                </div>
              </div>
              <div class="modal-footer">
                <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">
                  <i class="fas fa-times me-1"></i>Cancel
                </button>
                <button type="button" class="btn btn-danger" onclick="confirmDeleteEmployee(${employee.id})">
                  <i class="fas fa-trash me-1"></i>Delete Employee
                </button>
              </div>
            </div>
          </div>
        </div>
      `;
  // Remove existing modal if present
  const existingModal = document.getElementById("deleteConfirmModal");
  if (existingModal) {
    existingModal.remove();
  }

  // Add modal to body
  document.body.insertAdjacentHTML("beforeend", confirmationHtml);

  // Show modal
  const modal = new bootstrap.Modal(
    document.getElementById("deleteConfirmModal")
  );
  modal.show();
}
// Actual Deletion
function confirmDeleteEmployee(employeeId) {
  const employeeIndex = USERS["user"].findIndex((emp) => emp.id === employeeId);

  if (employeeIndex !== -1) {
    // Remove employee from array
    const deletedEmployee = USERS["user"].splice(employeeIndex, 1)[0];

    // Hide confirmation modal
    const confirmModal = bootstrap.Modal.getInstance(
      document.getElementById("deleteConfirmModal")
    );
    if (confirmModal) {
      confirmModal.hide();
    }

    // Refresh the employee table
    populateEmployeeTable();

    // Show success notification
    showSuccessNotification(
      `Employee ${deletedEmployee.name} has been deleted successfully.`
    );
    console.log("Employee deleted:", deletedEmployee);
  } else {
    alert("Error: Employee not found!");
  }
}

// ADD EMPLOYEE

// Function to show the new employee modal
function showNewEmployeeModal() {
  // Reset form
  document.getElementById("newEmployeeForm").reset();

  // Set default hire date to today
  const today = new Date().toISOString().split("T")[0];
  document.getElementById("newEmployeeHireDate").value = today;

  // Show modal
  const modal = new bootstrap.Modal(
    document.getElementById("newEmployeeModal")
  );
  modal.show();
}

// Function to generate new employee ID
function generateNewId() {
  if (!USERS["user"] || USERS["user"].length === 0) {
    return { id: 1, employee_id: "EMP001" };
  }

  const maxId = Math.max(...USERS["user"].map((emp) => emp.id));
  const newId = maxId + 1;
  const employeeId = `EMP${newId.toString().padStart(3, "0")}`;

  return { id: newId, employee_id: employeeId };
}

// Function to check email uniqueness
function checkEmailUnique(email) {
  return !USERS["user"].some(
    (emp) => emp.email && emp.email.toLowerCase() === email.toLowerCase()
  );
}

// Function to add new employee
function addNewEmployee() {
  // Get form values
  const name = document.getElementById("newEmployeeName").value.trim();
  const email = document.getElementById("newEmployeeEmail").value.trim();
  const password = document.getElementById("newEmployeePassword").value;
  const department = document.getElementById("newEmployeeDepartment").value;
  const position = document.getElementById("newEmployeePosition").value.trim();
  const hireDate = document.getElementById("newEmployeeHireDate").value;

  // Validate required fields
  if (!name || !email || !password || !department || !position || !hireDate) {
    alert("Please fill in all required fields!");
    return;
  }

  // Validate email format
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    alert("Please enter a valid email address!");
    return;
  }

  // Validate password length
  if (password.length < 6) {
    alert("Password must be at least 6 characters long!");
    return;
  }

  // Check email uniqueness
  if (!checkEmailUnique(email)) {
    alert("This email address is already in use!");
    document.getElementById("newEmployeeEmail").focus();
    return;
  }

  // Generate new ID
  const { id, employee_id } = generateNewId();

  // Create new employee object
  const newEmployee = {
    id: id,
    employee_id: employee_id,
    name: name,
    email: email,
    password: password,
    phone: document.getElementById("newEmployeePhone").value.trim() || "",
    address: document.getElementById("newEmployeeAddress").value.trim() || "",
    dob: document.getElementById("newEmployeeDob").value || "",
    city: document.getElementById("newEmployeeCity").value.trim() || "",
    zipcode: document.getElementById("newEmployeeZipcode").value.trim() || "",
    department: department,
    position: position,
    hire_date: hireDate,
    status: document.getElementById("newEmployeeStatus").value || "Active",
  };

  // Add to USERS array
  USERS["user"].push(newEmployee);

  // Hide modal
  const modal = bootstrap.Modal.getInstance(
    document.getElementById("newEmployeeModal")
  );
  modal.hide();

  // Reset form
  document.getElementById("newEmployeeForm").reset();

  // Refresh employee table if function exists
  if (typeof populateEmployeeTable === "function") {
    populateEmployeeTable();
  }

  // Show success notification
  if (typeof showSuccessNotification === "function") {
    showSuccessNotification(
      `Employee ${newEmployee.name} (${newEmployee.employee_id}) added successfully!`
    );
  } else {
    alert(
      `Employee ${newEmployee.name} (${newEmployee.employee_id}) added successfully!`
    );
  }

  console.log("New employee added:", newEmployee);
}

//   // Success notification function (if not already exists)
//   function showSuccessNotification(message) {
//     const notification = document.createElement('div');
//     notification.className = 'alert alert-success alert-dismissible position-fixed';
//     notification.style.cssText = 'top: 20px; right: 20px; z-index: 9999; min-width: 350px;';
//     notification.innerHTML = `
//       <div class="d-flex align-items-center">
//         <i class="fas fa-check-circle me-2 fs-5"></i>
//         <span>${message}</span>
//       </div>
//       <button type="button" class="btn-close" onclick="this.parentElement.remove()"></button>
//     `;

//     document.body.appendChild(notification);

//     setTimeout(() => {
//       if (notification.parentNode) {
//         notification.remove();
//       }
//     }, 4000);
//   }
