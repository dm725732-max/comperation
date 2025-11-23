

var Productivity = 99;
var Commitment = 95 ;
var TeamSpirit = 10 ;
 
var Number1 = Number (prompt("ادخل القيمه الاولي من 0 إلي 100"));
var Number2 = Number (prompt("ادخل القيمه الثانيه من 0 إلي 100"));
var Number3 = Number (prompt("ادخل القيمه الثالثه من 0 إلي 100"));
var total = Number1 + Number2+ Number3 ;
var average = total / 3 ;
console.log(average);

var Result;
if(average >= 90){
    Result = 'ممتاز جدا'
    
}
else if(average >=75){
   Result = "جيد جدا"
}
else if (average >=60){
    Result = "مقبول"
}
else if (average >=50){
    Result = "ضعيف"
}
else{
    Result = "راسب"
}
console.log(Result);
document.write(`
<div class="allbox">
    <h1>نظام تقييم أداء الموظفين</h1>
    <p>أدخل درجات الموظف للحصول على تقييم شامل</p>
    <div class="box">
        <div class="box-row">
            <div class="item">
                <h3>الإنتاجية</h3>
                <p>${Number1}</p>
            </div>
            <div class="item">
                <h3>الإلتزام</h3>
                <p>${Number2}</p>
            </div>
        </div>

        <div class="box-row">
            <div class="item">
                <h3>روح التعاون مع الفريق</h3>
                <p>${Number3}</p>
            </div>

            <div class="item">
                <h3>المتوسط</h3>
                <p>${average}</p>
            </div>
        </div>

        <div class="allresult">
            <div class="result">
                <h3>المتوسط العام</h3>
                <p>${average}</p>
            </div>

            <div class="finalresult">
                <h3>النتيجة النهائية</h3>
                <p>${Result}</p>
            </div>
        </div>

    </div>
</div>
`);
