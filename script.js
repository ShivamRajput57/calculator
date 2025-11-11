const down_pad = document.querySelector(".down");
const calc = document.querySelector(".calculator");
const special_btn = document.querySelector(".spcial_btn");
const display_screen = document.querySelector(".display_screen");
console.log(down_pad);

let nums1_flag = false;
let nums2_flag = false;
let oper_flag = false;
let result_flag = false;
let first_edge = true;
let nums2_second_edge = false;

let nums1 = "";
let nums2 = "";
let op = "";
let result = "";
let temp_num = "";
let zero_flag = false;

let display_content = "0";

function display() {
  display_screen.innerText = display_content;
}

function num(e) {
  let curr_num = e.target.innerText;
  if (curr_num == "0" && zero_flag == false) {
    zero_flag = false;
    temp_num = "0";
  } else {
    if (zero_flag == false) {
      temp_num = "";
      zero_flag = true;
      temp_num += curr_num;
    } else {
      temp_num += curr_num;
    }
  }

  //for display

  if (!nums1_flag) {
    display_content = temp_num;
    display();
    return;
  }

  display_content = nums1 + " " + op + " " + temp_num;

  display();
}

function oper(e) {
  op = e.target.innerText;
  //for display
  display_content = nums1 + " " + e.target.innerText + " ";
  display();
}

function calculate(n1, n2, operator) {
  let res = 0;
  let num1 = parseFloat(n1);
  let num2 = parseFloat(n2);
  switch (operator) {
    case "+":
      res = num1 + num2;
      break;
    case "-":
      res = num1 - num2;
      break;
    case "*":
      res = num1 * num2;
      break;
    case "/":
      // do round offf
      res = Math.round((num1 / num2) * 100000) / 100000;
      break;
    default:
      res = 0;
  }
  return res;
}

down_pad.addEventListener("click", (e) => {
  if (e.target.className === "num") {
    num(e);
  }
  if (e.target.className === "operator") {
    zero_flag = false;

    if (first_edge) {
      if (temp_num != "") {
        nums1 = temp_num;
        nums1_flag = true;
        first_edge = false;
        temp_num = "";
        console.log("nums1:", nums1);
      }
    } else {
      if (temp_num != "") {
        nums2 = temp_num;
        nums2_flag = true;
        temp_num = "";
        console.log("nums2:", nums2);
        //calculate
        result = calculate(nums1, nums2, op);
        nums1 = result.toString();

        display();

        console.log("result:", result);
      }
    }
    oper(e);
  }
});

special_btn.addEventListener("click", (e) => {
  console.log("special clicked");
  console.log(e.target.className);
  if (e.target.className === "equals") {
    if (first_edge == false && nums1_flag == false) {
      if (temp_num != "") {
        nums1 = temp_num;
        nums1_flag = true;
        temp_num = "";
        display_content = nums1;
        display();
        return;
      } else {
        display_content = "0";
        display();
        return;
      }
    }
    if (temp_num != "") {
      nums2 = temp_num;
      nums2_flag = true;
      temp_num = "";
      console.log("nums2:", nums2);

      //calculate
      result = calculate(nums1, nums2, op);
      nums1 = result.toString();
      display_content = nums1;
      display();
      console.log("result:", result);
    } else {
      display_content = nums1;
      display();
      return;
    }
  } else if (e.target.className === "ac") {
    //reset all
    nums1_flag = false;
    nums2_flag = false;
    oper_flag = false;
    result_flag = false;
    first_edge = true;
    nums2_second_edge = false;
    temp_num = "";
    nums1 = "";
    nums2 = "";
    op = "";
    result = "";
    display_content = "0";
    zero_flag = false;
    display();
  }
});
