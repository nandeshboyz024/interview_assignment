const fields = [{
    "key": "user_name",
    "label": "Name",
    "type": "text",
    "maxLength": "10"
  },{
    "key": "email_id",
    "label": "Email",
    "type": "email",
    "placeholder":"email must be end with @gmail.com"
  },{
    "key": "mobile",
    "label": "Mobile Number",
    "type": "text"
  }];
  
let formId = document.getElementById("my-form");

// <label for=""></label>
        // <input type="text/submit/hidden/button/image" name="" id="" value="" />
  
// let label1 = `<label for="${field.label}"></label>`


// let input1;
// if(field.maxLength){ 
//   input1 = `<input type="${field.type}" name="" id="${field.key}" value="" maxLength=${field.maxLength} />`;
// }
// else{
//   input1 = `<input type="${field.type}" name="" id="${field.key}" value="" />`
// }

// let button = `<button type="submit"></button>`

// var mi = document.createElement("input");
// mi.setAttribute('type', field.type);
// mi.setAttribute('id',field.key);
// mi.setAttribute('value', '');

// var elem2 = document.createElement("label");
// elem2.innerHTML = field.label;
// elem2.setAttribute("value",field.label);

var button = document.createElement("button");
button.appendChild(document.createTextNode("Submit"));


// formId.innerHTML=`${label1}\n ${input1}\n${button}`;

// formId.appendChild(elem2);
// formId.appendChild(mi);
// formId.appendChild(element);

fields.forEach(field=>{
  let labelInputDiv = document.createElement('div');
  labelInputDiv.className="labelInputDiv";
  
  var label = document.createElement("label");
  label.innerHTML = field.label;
  label.setAttribute("value",field.label);
  
  var input = document.createElement("input");
  input.setAttribute('width',"100px");
  input.setAttribute('type', field.type);
  input.setAttribute('id',field.key);
  if(field.maxLength){
    input.setAttribute('maxLength',field.maxLength);
  }
  if(field.placeholder){
    input.setAttribute('placeholder',field.placeholder);
  }
  
  input.style.width = "300px";
  
  labelInputDiv.appendChild(label);
  labelInputDiv.appendChild(input);
  
  formId.appendChild(labelInputDiv);
})

formId.appendChild(button);



button.onclick = ()=>{
  // alert("i am clicked");
  
  let userNameLabel = document.getElementById('user_name');
  if(userNameLabel){
    let userName = userNameLabel.value.trim();
    if(userName.length==0){
      alert("username can't be empty");
      return;
    }
  }
  let emailIdLabel = document.getElementById('email_id');
  if(emailIdLabel){
    let emailId = emailIdLabel.value.trim();
    if (!emailId.endsWith("@gmail.com")){
      alert("Email should be end with @gmail.com");
      return;
    }
  }
  
  let mobileLabel = document.getElementById('mobile');
  if(mobileLabel){
    let mobileNumber = mobileLabel.value;
    for(let char of mobileNumber){
      if(char<'0' || char>'9'){
        alert("mobile number should contain only digits.");
        return;
      }
    }
    if(mobileNumber.length!=10){
      alert("mobile number should contain 10 digits.");
      return;
    }
  }
  
  alert("form submitted successfully");
}