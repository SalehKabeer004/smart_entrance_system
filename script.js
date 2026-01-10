function checkEntry() {

 
  const ageVal = document.getElementById("age").value;
  const lateVal = document.getElementById("late-minutes").value;
  const warnVal = document.getElementById("warning-counts").value;

  const result = document.getElementById("result-box");
  const warning = document.getElementById("warning-box");


  if (ageVal === "" || lateVal === "" || warnVal === "") {
    result.innerHTML = "Please fill all fields";
    result.className = "denied";
    return; 
  } 


  const age = Number(ageVal);
  const lateMinutes = Number(lateVal);
  let warningCounts = Number(warnVal);

  if (age < 0 || lateMinutes < 0 || warningCounts < 0) {
    result.innerHTML = "Please fill correct data in fields";
    result.className = "denied";
    return; 
  }

  const admit = document.querySelector('input[name="admit"]:checked');
  const fee = document.querySelector('input[name="fee"]:checked');

  
  if (!admit || !fee) {
    result.innerHTML = "Please select Admit Card and Fee status";
    result.className = "denied";
    return;
  }

  const admitCard = admit.value;
  const feePaid = fee.value;

  
  if (age < 18 || admitCard !== "yes" || feePaid !== "yes") {
    ++warningCounts;
    result.innerHTML = "Entry denied due to missing requirements";
    result.className = "denied";
    warning.innerHTML = "Warning Count: " + warningCounts;
    warning.className = "warning";
    return;
  }

  
  if (lateMinutes > 10) {
    warningCounts++;
    if (warningCounts >= 2) {
      result.innerHTML = "Entry denied due to late arrival";
      result.className = "denied";
    } else {
      result.innerHTML = "Entry allowed with warning";
      result.className = "warning";
    }
    warning.innerHTML = "Warning Count: " + warningCounts;
    warning.className = "warning";
    return;
  }

  
  result.innerHTML = "Entry allowed";
  result.className = "success";
  warning.innerHTML = "Warning Count: " + warningCounts;
  warning.className = "warning";
}
