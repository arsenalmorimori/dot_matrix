var r1_0 = document.getElementById("r1_0");
var r1_1 = document.getElementById("r1_1");
var r1_2 = document.getElementById("r1_2");
var r1_3 = document.getElementById("r1_3");
var r1_4 = document.getElementById("r1_4");
var r1_5 = document.getElementById("r1_5");
var r1_6 = document.getElementById("r1_6");
var r1_7 = document.getElementById("r1_7");
var r1_8 = document.getElementById("r1_8");
var r1_9 = document.getElementById("r1_9");
var r1_10 = document.getElementById("r1_10");
var r1_11 = document.getElementById("r1_11");

var r2_0 = document.getElementById("r2_0");
var r2_1 = document.getElementById("r2_1");
var r2_2 = document.getElementById("r2_2");
var r2_3 = document.getElementById("r2_3");
var r2_4 = document.getElementById("r2_4");
var r2_5 = document.getElementById("r2_5");
var r2_6 = document.getElementById("r2_6");
var r2_7 = document.getElementById("r2_7");
var r2_8 = document.getElementById("r2_8");
var r2_9 = document.getElementById("r2_9");
var r2_10 = document.getElementById("r2_10");
var r2_11 = document.getElementById("r2_11");

var r3_0 = document.getElementById("r3_0");
var r3_1 = document.getElementById("r3_1");
var r3_2 = document.getElementById("r3_2");
var r3_3 = document.getElementById("r3_3");
var r3_4 = document.getElementById("r3_4");
var r3_5 = document.getElementById("r3_5");
var r3_6 = document.getElementById("r3_6");
var r3_7 = document.getElementById("r3_7");
var r3_8 = document.getElementById("r3_8");
var r3_9 = document.getElementById("r3_9");
var r3_10 = document.getElementById("r3_10");
var r3_11 = document.getElementById("r3_11");

var r4_0 = document.getElementById("r4_0");
var r4_1 = document.getElementById("r4_1");
var r4_2 = document.getElementById("r4_2");
var r4_3 = document.getElementById("r4_3");
var r4_4 = document.getElementById("r4_4");
var r4_5 = document.getElementById("r4_5");
var r4_6 = document.getElementById("r4_6");
var r4_7 = document.getElementById("r4_7");
var r4_8 = document.getElementById("r4_8");
var r4_9 = document.getElementById("r4_9");
var r4_10 = document.getElementById("r4_10");
var r4_11 = document.getElementById("r4_11");

var r5_0 = document.getElementById("r5_0");
var r5_1 = document.getElementById("r5_1");
var r5_2 = document.getElementById("r5_2");
var r5_3 = document.getElementById("r5_3");
var r5_4 = document.getElementById("r5_4");
var r5_5 = document.getElementById("r5_5");
var r5_6 = document.getElementById("r5_6");
var r5_7 = document.getElementById("r5_7");
var r5_8 = document.getElementById("r5_8");
var r5_9 = document.getElementById("r5_9");
var r5_10 = document.getElementById("r5_10");
var r5_11 = document.getElementById("r5_11");

var r6_0 = document.getElementById("r6_0");
var r6_1 = document.getElementById("r6_1");
var r6_2 = document.getElementById("r6_2");
var r6_3 = document.getElementById("r6_3");
var r6_4 = document.getElementById("r6_4");
var r6_5 = document.getElementById("r6_5");
var r6_6 = document.getElementById("r6_6");
var r6_7 = document.getElementById("r6_7");
var r6_8 = document.getElementById("r6_8");
var r6_9 = document.getElementById("r6_9");
var r6_10 = document.getElementById("r6_10");
var r6_11 = document.getElementById("r6_11");

var r7_0 = document.getElementById("r7_0");
var r7_1 = document.getElementById("r7_1");
var r7_2 = document.getElementById("r7_2");
var r7_3 = document.getElementById("r7_3");
var r7_4 = document.getElementById("r7_4");
var r7_5 = document.getElementById("r7_5");
var r7_6 = document.getElementById("r7_6");
var r7_7 = document.getElementById("r7_7");
var r7_8 = document.getElementById("r7_8");
var r7_9 = document.getElementById("r7_9");
var r7_10 = document.getElementById("r7_10");
var r7_11 = document.getElementById("r7_11");

var r8_0 = document.getElementById("r8_0");
var r8_1 = document.getElementById("r8_1");
var r8_2 = document.getElementById("r8_2");
var r8_3 = document.getElementById("r8_3");
var r8_4 = document.getElementById("r8_4");
var r8_5 = document.getElementById("r8_5");
var r8_6 = document.getElementById("r8_6");
var r8_7 = document.getElementById("r8_7");
var r8_8 = document.getElementById("r8_8");
var r8_9 = document.getElementById("r8_9");
var r8_10 = document.getElementById("r8_10");
var r8_11 = document.getElementById("r8_11");

function change(button){
    button.onclick = function (){
    console.log(button.id + " pressed")
    console.log(button.value + " pressed")
    button.style.backgroundColor = (button.value == 1 ? "#e3e3e3" : "#f07777" )
    button.value = button.value == 1 ? 0 : 1;
    console.log(button.value + " pressed")
    testUpdate();
    }
}



function testUpdate(){
    document.getElementById("font").innerHTML = `<p>
    {${r1_0.value}, ${r1_1.value}, ${r1_2.value}, ${r1_3.value}, ${r1_4.value}, ${r1_5.value}, ${r1_6.value}, ${r1_7.value}, ${r1_8.value}, ${r1_9.value}, ${r1_10.value}, ${r1_11.value}}, <br>
    {${r2_0.value}, ${r2_1.value}, ${r2_2.value}, ${r2_3.value}, ${r2_4.value}, ${r2_5.value}, ${r2_6.value}, ${r2_7.value}, ${r2_8.value}, ${r2_9.value}, ${r2_10.value}, ${r2_11.value}}, <br>
    {${r3_0.value}, ${r3_1.value}, ${r3_2.value}, ${r3_3.value}, ${r3_4.value}, ${r3_5.value}, ${r3_6.value}, ${r3_7.value}, ${r3_8.value}, ${r3_9.value}, ${r3_10.value}, ${r3_11.value}}, <br>
    {${r4_0.value}, ${r4_1.value}, ${r4_2.value}, ${r4_3.value}, ${r4_4.value}, ${r4_5.value}, ${r4_6.value}, ${r4_7.value}, ${r4_8.value}, ${r4_9.value}, ${r4_10.value}, ${r4_11.value}}, <br>
    {${r5_0.value}, ${r5_1.value}, ${r5_2.value}, ${r5_3.value}, ${r5_4.value}, ${r5_5.value}, ${r5_6.value}, ${r5_7.value}, ${r5_8.value}, ${r5_9.value}, ${r5_10.value}, ${r5_11.value}}, <br>
    {${r6_0.value}, ${r6_1.value}, ${r6_2.value}, ${r6_3.value}, ${r6_4.value}, ${r6_5.value}, ${r6_6.value}, ${r6_7.value}, ${r6_8.value}, ${r6_9.value}, ${r6_10.value}, ${r6_11.value}}, <br>
    {${r7_0.value}, ${r7_1.value}, ${r7_2.value}, ${r7_3.value}, ${r7_4.value}, ${r7_5.value}, ${r7_6.value}, ${r7_7.value}, ${r7_8.value}, ${r7_9.value}, ${r7_10.value}, ${r7_11.value}}, <br>
    {${r8_0.value}, ${r8_1.value}, ${r8_2.value}, ${r8_3.value}, ${r8_4.value}, ${r8_5.value}, ${r8_6.value}, ${r8_7.value}, ${r8_8.value}, ${r8_9.value}, ${r8_10.value}, ${r8_11.value}}&nbsp
</p>`;

}







change(r1_0)
change(r1_1)
change(r1_2)
change(r1_3)
change(r1_4)
change(r1_5)
change(r1_6)
change(r1_7)
change(r1_8)
change(r1_9)
change(r1_10)
change(r1_11)

change(r2_0)
change(r2_1)
change(r2_2)
change(r2_3)
change(r2_4)
change(r2_5)
change(r2_6)
change(r2_7)
change(r2_8)
change(r2_9)
change(r2_10)
change(r2_11)

change(r3_0)
change(r3_1)
change(r3_2)
change(r3_3)
change(r3_4)
change(r3_5)
change(r3_6)
change(r3_7)
change(r3_8)
change(r3_9)
change(r3_10)
change(r3_11)

change(r4_0 )
change(r4_1 )
change(r4_2 )
change(r4_3 )
change(r4_4 )
change(r4_5 )
change(r4_6 )
change(r4_7 )
change(r4_8 )
change(r4_9 )
change(r4_10 )
change(r4_11 )

change(r5_0 )
change(r5_1 )
change(r5_2 )
change(r5_3 )
change(r5_4 )
change(r5_5 )
change(r5_6 )
change(r5_7 )
change(r5_8 )
change(r5_9 )
change(r5_10 )
change(r5_11 )

change(r6_0 )
change(r6_1 )
change(r6_2 )
change(r6_3 )
change(r6_4 )
change(r6_5 )
change(r6_6 )
change(r6_7 )
change(r6_8 )
change(r6_9 )
change(r6_10 )
change(r6_11 )

change(r7_0 )
change(r7_1 )
change(r7_2 )
change(r7_3 )
change(r7_4 )
change(r7_5 )
change(r7_6 )
change(r7_7 )
change(r7_8 )
change(r7_9 )
change(r7_10 )
change(r7_11 )

change(r8_0 )
change(r8_1 )
change(r8_2 )
change(r8_3 )
change(r8_4 )
change(r8_5 )
change(r8_6 )
change(r8_7 )
change(r8_8 )
change(r8_9 )
change(r8_10 )
change(r8_11 )