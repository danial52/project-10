const userInfo = {
  name: "",
  surname: "",
  age: "",
  about: "",
  location: "",
};

const getButtonValue = document.querySelector(".btn");

function getValue() {
  const valueName = document.querySelector(".inputName").value;
  console.log(`Мое имя: ${valueName}`);
  userInfo.name = valueName;

  const valueSurname = document.querySelector(".inputName1").value;
  console.log(`Фамилия: ${valueSurname}`);
  userInfo.surname = valueSurname;

  const valueAge = document.querySelector(".inputName2").value;
  console.log(`Возраст: ${valueAge}`);
  userInfo.age = valueAge;

  const valueAbout = document.querySelector("#about").value;
  console.log(`Сообщение: ${valueAbout}`);
  userInfo.about = valueAbout;

  const valueLocation = document.querySelector("#Location").value;
  console.log(`Местоположение: ${valueLocation}`);
  userInfo.location = valueLocation;

  console.log(userInfo);
}

getButtonValue.addEventListener("click", getValue);
