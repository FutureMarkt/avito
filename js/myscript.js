$(document).ready(function(){
   $('.btzakk ').click( function(){ // ловим клик по ссылке с классом go_to
	
       
	    $('html, body').animate({ scrollTop: $('.section_5').offset().top }, 500); // анимируем скроолинг к элементу scroll_el
        
	    return false; // выключаем стандартное действие
    });
    
	var pl1_right = 95;
	var pl1_top = 147;
	var pl1_rightH = pl1_right;
	var pl1_topH = pl1_top;
	var heightw_window = $(window).height();
	
	var pl2_right = 88;
	var pl2_top = 150;
	var pl2_rightH = pl2_right;
	var pl2_topH = pl2_top;
	
	//alert(heightw_window) ;
    setInterval(function () {
		
			$(".pl1").css({ "right": pl1_right,"top": pl1_top });
			pl1_right = pl1_right+0.07;
			pl1_top = pl1_top+0.1;
			if (pl1_top+90>=heightw_window){
				pl1_top = pl1_topH-70;
				pl1_right = 0;
			}
			
			$(".pl2").css({ "right": pl2_right,"bottom": pl2_top });
			pl2_right = pl2_right+0.07;
			pl2_top = pl2_top-0.1;
			if (pl2_top+120<=0){
				pl2_top = pl2_topH-70;
				pl2_right = 0;
			}
		}, 10);
    
});