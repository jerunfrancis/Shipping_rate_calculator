(function () {



  /* =============================

     CREATE CONTAINER

  ============================== */

  const container = document.createElement("div");

  container.id = "shipping-widget";

  document.body.appendChild(container);



  /* =============================

     HTML

  ============================== */

  container.innerHTML = `

  
    <div class="sr-card">

    <div class="sr-icon">
    <img src="icons8-shipping.gif" />
  </div>
      
     <h2 class="sr-title">
        <span class="orange">Shipping rates calculator</span>
      </h2>

      <div class="sr-tabs">

        <button type="button" class="tab active" data-tab="domestic">Domestic</button>
        <button type="button" class="tab" data-tab="international">International</button>

      </div>



      <!-- ================= DOMESTIC ================= -->

      <div class="tab-content" id="domestic">
        <div class="grid">

          <div>

            <label>Pickup Pincode*</label>
            <input id="pickupPin">
            <small class="error" id="pickupError"></small>

          </div>
          
          <div>

            <label>Delivery Pincode*</label>
            <input id="deliveryPin">
            <small class="error" id="deliveryError"></small>

          </div>

          <div>
            <label>Weight*</label>
            <div class="inline">
              <input id="weight" value="0.5">
              <span class="unit">KG</span>
            </div>
          <small class="error" id="weightError"></small>

          </div>

          <div>

            <label>Dimensions (Optional)</label>
            <div class="dims">

              <input id="length" placeholder="L">
              <span>X</span>
              <input id="width" placeholder="W">
              <span>X</span>
              <input id="height" placeholder="H">
              <span class="unit">CM</span>
            </div>

          </div>

          <div>
            <label>Payment Mode*</label>
            <div class="radio">
              <label><input type="radio" name="pay" value="prepaid" checked> Prepaid</label>
              <label><input type="radio" name="pay" value="cod"> COD</label>

            </div>
            </div>
          <div>

            <label>Shipment Value</label>
            <input id="shipmentValue" value="2000">

          </div>
        </div>
        <div class="actions">
          <button type="button" class="calc-dom">Calculate</button>
          <button type="button" class="reset-btn">Reset</button>
        </div>
        </div>
      <!-- ================= INTERNATIONAL ================= -->

      <div class="tab-content hidden" id="international">
        <div class="grid">
          <div>
            <label>Pickup Pincode*</label>
            <input id="intPickup">
            <small class="error" id="intPickupError"></small>
          </div>
          <div>

            <label>Country*</label>
            <select id="country">
              <option value="">Select Country</option>
              <option value="USA">USA</option>
              <option value="UK">UK</option>
              <option value="UAE">UAE</option>
            </select>
            <small class="error" id="countryError"></small>

          </div>
          <div>

            <label>Weight*</label>
            <input id="intWeight" value="0.5">
            <small class="error" id="intWeightError"></small>

          </div>

          <div>

            <label>Dimensions (Optional)</label>
            <div class="dims">
              <input id="intLength" placeholder="L">
              <span>X</span>
              <input id="intWidth" placeholder="W">
              <span>X</span>
              <input id="intHeight" placeholder="H">
              <span class="unit">CM</span>
            </div>

          </div>
        </div>
        <div class="actions">
           <button type="button" class="calc-int ">Calculate</button>
           <button type="button" class="reset-btn">Reset</button>
        </div>
      </div>
    </div>
`;

  /* =============================

     CSS

  ============================== */

  const style = document.createElement("style");

  style.innerHTML = `

    #shipping-widget {

      max-width: 800px;
      margin: 40px auto;
      font-family: Arial, sans-serif;
      background: #F3F2F1;
    

    }

    .sr-card {
      
      background:#ffffff;
      padding: 30px;
      border-radius: 16px;
      box-shadow: 0 8px 25px rgba(0,0,0,0.08);
      background-image: url("delivery5.jpg");
      background-repeat: no-repeat;
    
     
      background-position: center bottom;
      background-size: 100% auto;
    
   
      padding-bottom: 160px;

      position: relative;
      overflow: hidden;
      
     
    }

    .sr-card::after {
      content: "";
      position: absolute;
      bottom: 0;
      left: 0;
    
      width: 100%;
      height: 160px;
    
      background-image:
        linear-gradient(#F3F2F1, #F3F2F1),
        url("delivery5.jpg");
    
      background-repeat: no-repeat;
      background-position: center bottom;
      background-size: cover;
    
      background-blend-mode: soft-light;
    
      pointer-events: none;
    }
    
    
    
    .sr-icon {
      display: flex;
      justify-content: center;
      margin-bottom: 10px;
    }

  

    .sr-title {
      font-size: 40px;
      text-align: center;
      font-weight: 700;
      
    }

    .blue { color: #2f2d8a; }
    
    .sr-title .orange {
     
      display: inline-block;

  background: linear-gradient(90deg, #4facfe, #00f2fe);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;

  overflow: hidden;
  white-space: nowrap;
  width: 0;

  animation: typing 2.5s steps(30, end) forwards;
      
    }
    @keyframes typing {
      from {
        width: 0;
      }
      to {
        width: 100%;
      }
    }


    .sr-tabs {
      display: flex;
      gap: 30px;
      justify-content: center;
      margin-bottom: 25px;

    }
    .tab {

      background: none;
      border: none;
      padding: 10px;
      font-size: 22px;
      cursor: pointer;
      color: #827D7D;

    }

    .tab.active {

      color: #7EE4E6;
      border-bottom: 3px solid #7EE4E6;
      font-weight: 600;

    }

    label {

      font-size: 18px;
      margin-bottom: 8px;
      display: block;
      color: #827D7D;

    }
 
    input {
      transition: border 0.2s ease;
    }
    
    input:hover {
      border-color: #7EE4E6;
    }
    
    input:focus {
      border-color: #7EE4E6;
      outline: none;
      box-shadow: 0 0 0 2px rgba(37, 99, 235, 0.2);
    }
    
    input, select {

      width: 100%;
      padding: 10px;
      border-radius: 8px;
      border: 1px solid #7EE4E6;
      box-sizing: border-box;

    }

    .grid {

      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 20px 30px;

    }

    .inline {

      display: flex;
      align-items: center;

    }

    .unit {
      background: #f3f4f6;
      padding: 10px 14px;
      margin-left: 6px;
      border-radius: 6px;
      font-size: 13px;

    }
    .reset-btn {
      padding: 12px 28px;
      font-size: 15px;
      font-weight: 500;
      cursor: pointer;
    
      color: #2563eb;
      background: #EDF2F2;
    
      border-radius: 10px;
      border: 2px solid transparent;
    
      background-image:
        linear-gradient(#EDF2F2, #EDF2F2),
        linear-gradient(90deg, #4facfe, #00f2fe);
    
      background-origin: border-box;
      background-clip: padding-box, border-box;
    
      transition: 0.3s ease;
    }
    
  
    .dims {
      display: flex;
      align-items: center;
      gap: 6px;
    }

    .radio {
      display: flex;
  gap: 25px;
  align-items: center;

    }

    .radio label {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 16px;
      cursor: pointer;
      margin-top: 12px;
      
    }

    .actions {
      margin-top: 30px;
    }

    .calc-dom,

    .calc-int {
      padding: 12px 28px;
      font-size: 15px;
      font-weight: 500;
      cursor: pointer;
    
      color: #2563eb;
      background: #EDF2F2;
    
      border-radius: 10px;
      border: 2px solid transparent;
    
      background-image:
        linear-gradient(#EDF2F2, #EDF2F2),
        linear-gradient(90deg, #4facfe, #00f2fe);
    
      background-origin: border-box;
      background-clip: padding-box, border-box;
    
      transition: 0.3s ease;
      
    }
   
    .error {

      color: red;
      font-size: 12px;
      margin-top: 4px;
      display: block;

    }

    .hidden {
      display: none;
    }
    @media (max-width: 768px) {

      /* form goes single column */
      .grid {
        grid-template-columns: 1fr;
      }
    
      /* reduce card padding */
      .sr-card {
        padding: 20px;
      }
    
      /* title size */
      .sr-title {
        font-size: 26px;
        line-height: 1.3;
      }

      .actions {
        display: flex;
        flex-direction: column;
        gap: 12px;
      }
    
      /* inputs comfortable on mobile */
      input,
      select {
        font-size: 15px;
        padding: 12px;
      }
    
      /* buttons full width */
      .calc-dom,
      .calc-int,
      .reset-btn {
        width: 100%;
        margin-left: 0;
      }
    
    }
    
  `;

  document.head.appendChild(style);



  /* =============================

     VALIDATION FUNCTIONS

  ============================== */





  async function checkPincode(pincode) {

    try {

      const response = await fetch(

        `https://api.postalpincode.in/pincode/${pincode}`

      );

 

      const data = await response.json();
      return data[0].Status === "Success";
    } catch (error) {
      return false;
    }
  }
  async function validateDomestic() {



    let ok = true;

 

    const pickup = container.querySelector("#pickupPin").value.trim();

    const delivery = container.querySelector("#deliveryPin").value.trim();

    const weight = container.querySelector("#weight").value.trim();

 

    container.querySelector("#pickupError").innerText = "";

    container.querySelector("#deliveryError").innerText = "";

    container.querySelector("#weightError").innerText = "";

 

    // -------- PICKUP PINCODE --------

    if (!pickup) {

      container.querySelector("#pickupError").innerText = "Pickup pincode required";

      return false;

    }

 

    if (!/^[1-9][0-9]{5}$/.test(pickup)) {

      container.querySelector("#pickupError").innerText = "Enter valid 6 digit pincode";

      return false;

    }

 

    const pickupValid = await checkPincode(pickup);

    if (!pickupValid) {

      container.querySelector("#pickupError").innerText = "Invalid pickup pincode";

      return false;

    }

 

    // -------- DELIVERY PINCODE --------

    if (!delivery) {

      container.querySelector("#deliveryError").innerText = "Delivery pincode required";

      return false;

    }

 

    if (!/^[1-9][0-9]{5}$/.test(delivery)) {

      container.querySelector("#deliveryError").innerText = "Enter valid 6 digit pincode";

      return false;

    }

 

    const deliveryValid = await checkPincode(delivery);

    if (!deliveryValid) {

      container.querySelector("#deliveryError").innerText = "Invalid delivery pincode";

      return false;

    }

 

    // -------- WEIGHT --------

    if (!weight || Number(weight) <= 0) {

      container.querySelector("#weightError").innerText = "Weight required";

      return false;

    }

 

    return ok;

  }

 



  async function validateInternational() {



    let ok = true;

 

    const pickup = container.querySelector("#intPickup").value.trim();

    const country = container.querySelector("#country").value;

    const weight = container.querySelector("#intWeight").value.trim();

 

    container.querySelector("#intPickupError").innerText = "";

    container.querySelector("#countryError").innerText = "";

    container.querySelector("#intWeightError").innerText = "";

 

    // -------- PICKUP PINCODE --------

    if (!pickup) {

      container.querySelector("#intPickupError").innerText =

        "Pickup pincode required";

      return false;

    }

 

    // format check

    if (!/^[1-9][0-9]{5}$/.test(pickup)) {

      container.querySelector("#intPickupError").innerText =

        "Enter valid 6 digit pincode";

      return false;

    }

 

    // API check

    const isValidPickup = await checkPincode(pickup);

    if (!isValidPickup) {

      container.querySelector("#intPickupError").innerText =

        "Invalid pickup pincode";

      return false;

    }

 

    // -------- COUNTRY --------

    if (!country) {

      container.querySelector("#countryError").innerText =

        "Select destination country";

      return false;

    }

 

    // -------- WEIGHT --------

    if (!weight || Number(weight) <= 0) {

      container.querySelector("#intWeightError").innerText =

        "Weight required";

      return false;

    }

 

    return ok;

  }

 

  // --- 1. The "Formula" (Math) ---

function calculateHaversineDistance(lat1, lon1, lat2, lon2) {

  const R = 6371; // Radius of Earth in KM

  const dLat = (lat2 - lat1) * (Math.PI / 180);

  const dLon = (lon2 - lon1) * (Math.PI / 180);

 

  const a =

    Math.sin(dLat / 2) * Math.sin(dLat / 2) +

    Math.cos(lat1 * (Math.PI / 180)) * Math.cos(lat2 * (Math.PI / 180)) * Math.sin(dLon / 2) * Math.sin(dLon / 2);

   

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return R * c;

}



// --- 2. The "Lookup" (API Call) ---

async function getCoordinates(pincode) {

  const url = `https://nominatim.openstreetmap.org/search?postalcode=${pincode}&country=India&format=json`;

  try {

    const response = await fetch(url);

    const data = await response.json();

    if (data.length > 0) {

      return { lat: parseFloat(data[0].lat), lon: parseFloat(data[0].lon) };

    } else {

      throw new Error("Invalid Pincode");

    }

  } catch (error) {

    console.error("Error finding location:", error);

    return null;

  }

}



// --- 3. The Main Function You Call ---

async function getDistance(pincode1, pincode2) {

  // Step A: Convert PINs to Lat/Lon

  const loc1 = await getCoordinates(pincode1);

  const loc2 = await getCoordinates(pincode2);



  if (!loc1 || !loc2) {

    return "Error: One or both pincodes are invalid.";

  }



  // Step B: Use the formula

  const km = calculateHaversineDistance(loc1.lat, loc1.lon, loc2.lat, loc2.lon);

  console.log("Distance:",km.toFixed(2));

 

  return  Number(km.toFixed(2));

   // Returns string like "150.50"

}





function calculateBillableWeight(weight, length, width, height) {



  // if dimensions not provided → use actual weight

  if (!length || !width || !height) {

    console.log( "weight:",weight);

    return weight;

  }



  const volumetricWeight = (length * width * height) / 5000;



 

  const finalWeight = Math.max(weight, volumetricWeight);



  return finalWeight;

}



function calculateIndianShippingCost(W, D) {



  let D_first = 0;

  let D_addl = 0;



  // -------- DISTANCE ZONE --------

  if (D <= 200) {

    D_first = 40;

    D_addl = 25;

  }

  else if (D <= 1000) {

    D_first = 75;

    D_addl = 50;

  }

  else if (D <= 2000) {

    D_first = 90;

    D_addl = 65;

  }

  else {

    D_first = 110;

    D_addl = 80;

  }



  // -------- WEIGHT SLABS --------

  // Each 0.5 kg = 1 slab

  const slabs = Math.ceil(W * 2);



  // -------- BASE COST --------

  const baseCost =

    D_first + ((slabs - 1) * D_addl);



  // -------- ADD HANDLING --------

  const withHandling = baseCost + 50;



  // -------- ADD GST --------

  const finalCost = withHandling * 1.18;



  console.log(finalCost);



  return Math.round(finalCost);

}



function calculateInternationalShippingCost(W, country) {



  let C_first = 0;

  let C_addl = 0;



  // -------- COUNTRY RATE MAPPING --------

  switch (country) {



    case "USA":

      C_first = 2500;

      C_addl = 800;

      break;



    case "UK":

    case "EU":

      C_first = 2000;

      C_addl = 650;

      break;



    case "UAE":

    case "Saudi":

      C_first = 1200;

      C_addl = 400;

      break;



    case "Australia":

      C_first = 2800;

      C_addl = 900;

      break;



    case "Canada":

      C_first = 2600;

      C_addl = 850;

      break;



    default:

      return "Country not supported";

  }



  // -------- WEIGHT SLABS (0.5 KG) --------

  const slabs = Math.ceil(W * 2);



  // -------- BASE COST --------

  const baseCost =

    C_first + ((slabs - 1) * C_addl);



  // -------- HANDLING --------

  const withHandling = baseCost + 100;



  // -------- GST --------

  const finalCost = withHandling * 1.18;



  return Math.round(finalCost);

}





  /* =============================

     EVENT DELEGATION

  ============================== */

  container.addEventListener("click", async function (e) {



    // TAB SWITCH

    if (e.target.classList.contains("tab")) {

      container.querySelectorAll(".tab").forEach(b => b.classList.remove("active"));

      e.target.classList.add("active");



      container.querySelectorAll(".tab-content").forEach(c => c.classList.add("hidden"));

      container.querySelector("#" + e.target.dataset.tab).classList.remove("hidden");

    }



    // DOMESTIC

    if (e.target.classList.contains("calc-dom")) {

      if (!(await validateDomestic())) return;





      const domesticData = {

        pickup: container.querySelector("#pickupPin").value,

        delivery: container.querySelector("#deliveryPin").value,

        weight: Number(container.querySelector("#weight").value),

        length: Number(container.querySelector("#length").value || 0),

        width: Number(container.querySelector("#width").value || 0),

        height: Number(container.querySelector("#height").value || 0),

        payment: container.querySelector('input[name="pay"]:checked').value,

        shipmentValue: Number(container.querySelector("#shipmentValue").value || 0)

      };

     

      const distanceKm = await getDistance(domesticData.pickup, domesticData.delivery);

      const billableWeight = calculateBillableWeight(domesticData.weight,domesticData.length,domesticData.width,domesticData.height);

      const cost = calculateIndianShippingCost(billableWeight, distanceKm );

      container.querySelector("#domestic").innerHTML = `
  <div style="
    padding: 40px;
    text-align: center;
  ">

    <h3 style="
      margin-bottom: 12px;
      font-size: 20px;
      font-weight: 500;
      color: #6b7280;
    ">
      The average shipping cost is
    </h3>

    <div style="
      font-size: 32px;
      font-weight: 700;
      color: #6c5ce7;
    ">
      ₹ ${cost}
    </div>

  </div>
`;





    }



    // INTERNATIONAL

    if (e.target.classList.contains("calc-int")) {

      if (!(await validateInternational())) return;





      const internationalData = {

        pickup: container.querySelector("#intPickup").value,

        country: container.querySelector("#country").value,

        weight: Number(container.querySelector("#intWeight").value),

        length: Number(container.querySelector("#intLength").value || 0),

        width: Number(container.querySelector("#intWidth").value || 0),

        height: Number(container.querySelector("#intHeight").value || 0)

      };



      const price = calculateInternationalShippingCost(

        internationalData.weight,

        internationalData.country

      );

      container.querySelector("#international").innerHTML = `
      <div style="
        padding: 40px;
        text-align: center;
      ">
    
        <h3 style="
          margin-bottom: 12px;
          font-size: 20px;
          font-weight: 500;
          color: #6b7280;
        ">
          The average shipping cost is
        </h3>
    
        <div style="
          font-size: 32px;
          font-weight: 700;
          color: #6c5ce7;
        ">
          ₹ ${price}
        </div>
    
      </div>
    `;
     }

     // RESET BUTTON
if (e.target.classList.contains("reset-btn")) {

  const currentTab =
    container.querySelector(".tab.active").dataset.tab;

  const activeSection =
    container.querySelector("#" + currentTab);

  // clear inputs
  activeSection.querySelectorAll("input, select").forEach(el => {
    if (el.type === "radio") {
      el.checked = el.defaultChecked;
    } else {
      el.value = "";
    }
  });

  // clear errors
  activeSection.querySelectorAll(".error").forEach(err => {
    err.innerText = "";
  });
}




  });



})();