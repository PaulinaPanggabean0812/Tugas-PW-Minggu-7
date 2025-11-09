async function loadCustomers() {
  try {
    const res = await fetch("/db/customers");
    const data = await res.json();

    const tbody = document.getElementById("customers");
    tbody.innerHTML = "";

    data.forEach(row => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${row.cust_id}</td>
        <td>${row.cust_name}</td>
        <td>${row.cust_city}</td>
      `;
      tbody.appendChild(tr);
    });

  } catch (err) {
    console.log("Error:", err);
  }
}

loadCustomers();