
 const images = {
        rock: '<img src="https://tse3.mm.bing.net/th/id/OIP.4h58OOuClCTJPHT_57VcUwHaHa?pid=Api&P=0&h=180" width="200" height="200">',
        paper: '<img src="https://tse3.mm.bing.net/th/id/OIP.bgrzMDgadTRDiPuelJmZUQHaG6?pid=Api&P=0&h=180" width="170" height="200">',
        sissor: '<img src="https://tse4.mm.bing.net/th/id/OIP.FBgTsXOFehZ_imMmjo97RQHaFS?pid=Api&P=0&h=180" width="200" height="200">'
    };

    function play(playerChoice) {
        const choices = ['rock', 'paper', 'sissor'];
        const computerChoice = choices[Math.floor(Math.random() * 3)];
        
        const img1=document.getElementById('answer1').innerHTML = images[playerChoice];
        const img2=document.getElementById('answer').innerHTML = images[computerChoice];
        const playeroption=playerChoice;
        const computeroption=computerChoice;
        if(playeroption===computeroption){
            document.getElementById('result').innerHTML="Game is Tie !!!!!";
        }
        else if((playeroption==='rock' && computeroption==='sissor')||(playeroption==='paper' && computeroption==='rock')||(playeroption==='sissor' && computeroption==='paper')){
             document.getElementById('result').innerHTML="Player Won the Match!!!";
        }
        else{
             document.getElementById('result').innerHTML="Computer Won the Match!!!";
        }
        
    }