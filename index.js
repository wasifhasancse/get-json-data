// // function sum(a, b) {
// //   console.log(a, b)
// //   return a / b
// // }

// // // console.log(sum(0, 2))

// // // swap array values
// // let arr = [1, 2, 3, 4, 5]
// // [arr[0], arr[1]] = [arr[1], arr[0]]
// // console.log(arr)

// function outer() {
//   function inner() {
//     console.log('inner function')
//   }
//   return inner;
// }
// const outerFunction = outer();
// console.log(outerFunction)

// // closure example
// // function counter(name) {
// //   let count = 0;
// //   function innerCounter() {
// //     count++;
// //     console.log("count of ", name, count)
// //   }
// //   return innerCounter;
// // }

// // const counter1 = counter("counter -1")
// // counter1()
// // counter1()
// // counter1()
// // counter1()

// // const counter2 = counter("counter -2")
// // counter2()
// // counter2()
// // counter2()

// // counter1()
// // counter1()
// // counter1()

// function sum(a, b) {
//   console.log(a, b);
// }

// function result(click, s) {
//   if (click) {
//     return s(1, 2)
//   }
// }
// result(true, sum)


const loadData = () => {
  fetch("https://jsonplaceholder.typicode.com/users")
    .then(response => response.json())
    .then(json => showData(json));
}

const showData = (data) => {
  const dataContainer = document.getElementById("userCardContainer");
  data.forEach(element => {
    const dataCard = document.createElement('div');
    dataCard.innerHTML = `
    <div class="user-card">
      <div class="card-header">
        <h2>${element.name}</h2>
        <p class="username">${element.username}</p>
      </div>
      <div class="card-body">
        <div class="info-group">
          <label>Email:</label>
          <p>${element.email}</p>
        </div>
        <div class="info-group">
          <label>Phone:</label>
          <p>${element.phone}</p>
        </div>
        <div class="info-group">
          <label>Website:</label>
          <p>${element.website}</p>
        </div>
        <div class="info-group">
          <label>Address:</label>
          <p>${element.address.street}, ${element.address.suite}<br>${element.address.city}, ${element.address.zipcode}</p>
        </div>
        <div class="info-group">
          <label>Company:</label>
          <p><strong>${element.company.name}</strong><br>${element.company.catchPhrase}</p>
        </div>
      </div>
    </div>
    `;
    dataContainer.append(dataCard);
  });
}
