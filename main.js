//search method
var text = "The best school in the world is Digital School";
var result = text.search(/ Digital School/);
document.getElementById("result1").innerHTML = result;

//replace method
var text = "The best school in the world is Digital School";
var result = text.replace(/ Digital School/," Another School");
document.getElementById("result2").innerHTML = result;

//test method
var text = "abcdef";
var regex = new RegExp("abc");
document.getElementById("result3").innerHTML = regex.test(regex)

//match method
var text = "My school is the best school";
var regex = /school/g;
document.getElementById("result4").innerHTML = text.match(regex);

var text = "The best school in the world is Digital School";
regex = /i/g;
document.getElementById("result5").innerHTML = text.match(regex);

var text = "The best school in the world is Digital School";
regex = /[abc]/g;
document.getElementById("result6").innerHTML = text.match(regex);

var text = "Digital School is in the top 10 best's school in the world";
var regex = /[0-9]/g;
document.getElementById("result7").innerHTML = text.match(regex);

var text = "The best school in the world is Digital School";
var regex = (/(top|best|school)/g);
document.getElementById("result8").innerHTML = text.match(regex);

var text = "100 percent";
var regex = /\d/g;
document.getElementById("result9").innerHTML = text.match(regex);

var text = "The best school in the world is Digital School";
var regex = /\s/g;
document.getElementById("result10").innerHTML = text.match(regex);

var text = "Heeey,how are you!";
var regex = /e+/g;
document.getElementById("result11").innerHTML = text.match(regex);

var text = "hey,hi,hiiii";
var regex = /hi?/g;
document.getElementById("result12").innerHTML = text.match(regex);

var text = "Hello, heloooooo,heol";
var regex = /o{3}/g;
document.getElementById("result13").innerHTML = text.match(regex);

var text = "Helloooo, heloooooo,heol";
var regex = /o{3,5}/g;
document.getElementById("result14").innerHTML = text.match(regex);

var text = "Hello, heloooooo,end";
var regex = /end$/g;
document.getElementById("result15").innerHTML = text.match(regex);

var text = "cat, heloooooo,heol";
var regex = /^cat/g;
document.getElementById("result16").innerHTML = text.match(regex);