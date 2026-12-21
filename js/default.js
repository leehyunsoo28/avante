$(window).scroll(function(){//스크롤하는동안(스크롤할때마다)
	let sc = $(document).scrollTop();//얼마만큼 스크롤했는지의 값
	///////// .box 설정 /////////
	let s1 = sc;
	if ( s1 >= 1039 ){ s1 = 1039 };
	$('#contents_header').css({ top: -s1 + 1039 });
});

// color 버튼 클릭시 실행
function colorCar(i){
	document.querySelector(".avante_color").src="img/avante_color/avante_color_gasoline/avante_color_" + i + ".png";
};

//contetns_2_none
const contents_2_displey_none = document.querySelector(".contents_2_displey_none");
contents_2_displey_none.style.display="none";

// contents_2_1
const contents_img_a = document.querySelectorAll(".contents_img_a")
const contetns_2_1_border_top = document.querySelectorAll(".contents_2_1_border_top")

contetns_2_1_border_top.forEach(function(c){ c.style.borderTop="3px solid #ccc";})
contetns_2_1_border_top[0].style.borderTop="3px solid blue";

contents_img_a.forEach(function(c){ c.style.display="none"; });
contents_img_a[0].style.display="block";

function contents_a(i){
		contents_img_a.forEach(function(c){ c.style.display="none"; });
		contetns_2_1_border_top.forEach(function(c){ c.style.borderTop="3px solid #ccc";})

		contents_img_a[i].style.display="block";
		contetns_2_1_border_top[i].style.borderTop="3px solid blue";
}


//contents_2_2
const contents_img_b = document.querySelectorAll(".contents_img_b")
const contetns_2_2_border_top = document.querySelectorAll(".contents_2_2_border_top")

contetns_2_2_border_top.forEach(function(b){ b.style.borderTop="3px solid #ccc";})
contetns_2_2_border_top[0].style.borderTop="3px solid blue";

contents_img_b.forEach(function(a){ a.style.display="none"; });
contents_img_b[0].style.display="block";

function contents_b(i){
		contents_img_b.forEach(function(a){ a.style.display="none"; });
		contetns_2_2_border_top.forEach(function(b){ b.style.borderTop="3px solid #ccc";})

		contents_img_b[i].style.display="block";
		contetns_2_2_border_top[i].style.borderTop="3px solid blue";
}

//contents_2_3
const contents_img_c = document.querySelectorAll(".contents_img_c");
const contetns_2_3_border_top = document.querySelectorAll(".contetns_2_3_border_top");

contetns_2_3_border_top.forEach(function(b){ b.style.borderTop="3px solid #ccc";})
contetns_2_3_border_top[0].style.borderTop="3px solid blue";

contents_img_c.forEach(function(a){ a.style.display="none"; });
contents_img_c[0].style.display="block";

function contents_c(i){
		contents_img_c.forEach(function(a){ a.style.display="none"; });
		contetns_2_3_border_top.forEach(function(b){ b.style.borderTop="3px solid #ccc";})

		contents_img_c[i].style.display="block";
		contetns_2_3_border_top[i].style.borderTop="3px solid blue";
}

//contetns_colors
const colors_n_line = document.querySelector(".colors_n_line");
const colors_gasoline = document.querySelector(".colors_gasoline");

const avante_colors_n_line = document.querySelector(".avante_color_n_line");
const avante_colors_gasoline = document.querySelector(".avante_color_gasoline");

const gasoline = document.querySelector(".gasolineButton1");
const nline = document.querySelector(".nlineButton2");

colors_n_line.style.display="none";
avante_colors_n_line.style.display="none";


// color_gasoline 클릭시 가솔린 색상 나옴
function colorsGasoline() {
	colors_gasoline.style.display="block";
	colors_n_line.style.display="none";
	avante_colors_gasoline.style.display="block";
	avante_colors_n_line.style.display="none";
	gasoline.style.backgroundColor = "#007fa8"
	nline.style.backgroundColor = "#ededed"
	gasoline.style.color = "white"
	nline.style.color = "black"
}

// color_n_line 클릭시 n라인 색상 나옴
function colorsNline() {
	colors_n_line.style.display="block";
	colors_gasoline.style.display="none";
	avante_colors_n_line.style.display="block";
	avante_colors_gasoline.style.display="none";
	gasoline.style.backgroundColor = "#ededed"
	nline.style.backgroundColor = "#007fa8"
	gasoline.style.color = "black"
	nline.style.color = "white"
}

// colors_gasoline 버튼 클릭시 실행
function color_gasoline(i) {
	document.querySelector(".avante_color_gasoline").src="img/avante_color/avante_color_gasoline/avante_color_"+i+".png";
};

//colors_n_line
function color_n_line(i){
	document.querySelector(".avante_color_n_line").src="img/avante_color/avante_color_n_line/avante_color_"+i+".png";

};

// contetns_4_1_img
const contents_4_img = document.querySelectorAll(".contents_4_img");
const contents_4_1_1_border_top = document.querySelectorAll(".contents_4_1_1_border_top");

contents_4_1_1_border_top.forEach(function(interuir){ interuir.style.boderTop="3px solid #ccc"; });
contents_4_1_1_border_top[0].style.borderTop="3px solid blue";

contents_4_img.forEach(function(img){ img.style.display="none"; });
contents_4_img[0].style.display="block";

function contentsA(i){
	contents_4_img.forEach(function(img){ img.style.display="none"; });
	contents_4_1_1_border_top.forEach(function(intreuir){ intreuir.style.borderTop="3px solid #ccc"; });

	contents_4_img[i].style.display="block";
	contents_4_1_1_border_top[i].style.borderTop="3px solid blue";
}

//contetns_4_none
const contents_4_displey_none = document.querySelector(".contents_4_displey_none");
contents_4_displey_none.style.display="none";

// plus 누르면 보이고 //minus 누르면 안보임
function plus(i){
	document.querySelector(".contents_"+i+"_displey_none").style.display="block"
};

function minus(i){
	 document.querySelector(".contents_"+i+"_displey_none").style.display="none"
};

contents_7_body_vi.forEach(function(contents_7_body_none){
	contents_7_body_none.style.display="none";
});


// contents_5
const background_img = document.querySelector(".contents_5")
const contents_5_bottom_div = document.querySelectorAll(".contents_5_bottom_div")
contents_5_bottom_div.forEach(function(border){ border.style.borderTop="2px solid #a1a1a2"; });
contents_5_bottom_div[0].style.borderTop="2px solid #007fa8";
function  img(i){
	background_img.style.background="url(img/contents_5/contents_5_background_img_"+(i+1)+".jpg) no-repeat  center top";	
	contents_5_bottom_div.forEach(function(border){ border.style.borderTop="2px solid #a1a1a2"; });
	contents_5_bottom_div[i].style.borderTop="2px solid #007fa8";

}

// contents_6
const contents_6_body_vi = document.querySelectorAll(".contents_6_body_vi")
contents_6_body_vi.forEach(function(contents_6_body_none){ contents_6_body_none.style.display="none";});
contents_6_body_vi[0].style.display="block";

function contents_6_block(i) {
	contents_6_body_vi.forEach(function(cs){ cs.style.display="none";});
	contents_6_body_vi[(i-1)].style.display="block";
	//alert(i)
}

// contents_7
const contents_7_body_vi = document.querySelectorAll(".contents_7_body_vi")
contents_7_body_vi.forEach(function(contents_7_body_none){ contents_7_body_none.style.display="none";});
contents_7_body_vi[0].style.display="block";

function contents_7_block(i) {
	contents_7_body_vi.forEach(function(contents_7_body_none){ contents_7_body_none.style.display="none";});
	contents_7_body_vi[(i-1)].style.display="block";
	//alert(i)
}

// contents_8_1
const contents_8_1_img = document.querySelectorAll(".contents_8_1_img")
const contents_8_1_div = document.querySelectorAll(".contents_8_1_div")

const contents_8_displey_none = document.querySelector(".contents_8_displey_none");
contents_8_displey_none.style.display="none";

contents_8_1_img.forEach(function(contents_8_1_none){contents_8_1_none.style.display="none";});
contents_8_1_img[0].style.display="block";

contents_8_1_div.forEach(function(contents_8_1_border){contents_8_1_border.style.borderTop="2px solid #9b9b9b";})
contents_8_1_div[0].style.borderTop="2px solid #007fa8";

function contents_8_1_img_block(i){
	contents_8_1_img.forEach(function(contents_8_1_none){contents_8_1_none.style.display="none";});
	contents_8_1_img[(i-1)].style.display="block"

	contents_8_1_div.forEach(function(contents_8_1_border){contents_8_1_border.style.borderTop="2px solid #9b9b9b";}) //#00c  0000cc
	contents_8_1_div[(i-1)].style.borderTop="2px solid #007fa8";
	//alert(i)
}

// contents_9
const contents_9_body_vi = document.querySelectorAll(".contents_9_body_vi")
contents_9_body_vi.forEach(function(contents_9_body_none){ contents_9_body_none.style.display="none";});
contents_9_body_vi[0].style.display="block";

function contents_9_block(i) {
	contents_9_body_vi.forEach(function(contents_9_body_none){ contents_9_body_none.style.display="none";});
	contents_9_body_vi[(i-1)].style.display="block";
	//alert(i)
}

// contents_10_1
document.querySelector(".contents_10_displey_none").style.display="none";
const contents_10_1_img = document.querySelectorAll(".contents_10_1_img");
const contents_10_1_border_top = document.querySelectorAll(".border_top")

contents_10_1_img.forEach(function(contents_10_1_none){contents_10_1_none.style.display="none"});
contents_10_1_img[0].style.display="block";

contents_10_1_border_top.forEach(function(contents_10_1_border_top){contents_10_1_border_top.style.borderTop="2px solid #ccc"})
contents_10_1_border_top[0].style.borderTop="2px solid #007fa8"

function contents_10_1_block(i){
	contents_10_1_img.forEach(function(contents_10_1_none){contents_10_1_none.style.display="none"});
	contents_10_1_img[(i-1)].style.display="block";

	contents_10_1_border_top.forEach(function(contents_10_1_border_top){contents_10_1_border_top.style.borderTop="2px solid #ccc"})
	contents_10_1_border_top[(i-1)].style.borderTop="2px solid #007fa8"
}

// contents_10_2
const contents_10_2_img = document.querySelectorAll(".contents_10_2_img");
const contents_10_2_border_top = document.querySelectorAll(".contents_10_2_border_top")

contents_10_2_img.forEach(function(contents_10_2_none){contents_10_2_none.style.display="none"});
contents_10_2_img[0].style.display="block";

contents_10_2_border_top.forEach(function(contents_10_2_border_top){contents_10_2_border_top.style.borderTop="2px solid #ccc"})
contents_10_2_border_top[0].style.borderTop="2px solid #007fa8"

function contents_10_2_block(i){
	contents_10_2_img.forEach(function(contents_10_2_none){contents_10_2_none.style.display="none"});
	contents_10_2_img[(i-1)].style.display="block";

	contents_10_2_border_top.forEach(function(contents_10_2_border_top){contents_10_2_border_top.style.borderTop="2px solid #ccc"})
	contents_10_2_border_top[(i-1)].style.borderTop="2px solid #007fa8"
}

// contents_11
const contents_11_meinall = document.querySelectorAll(".contents_11_mein")
contents_11_meinall.forEach(function(contents_11_none){contents_11_none.style.display="none"});
contents_11_meinall[0].style.display="block"

function contents_11_mein(i){
	contents_11_meinall.forEach(function(contents_11_none){contents_11_none.style.display="none"});
	contents_11_meinall[(i-1)].style.display="block";
	//alert(i)
}

//contents_12
const contents_12_meinall = document.querySelectorAll(".contents_12_mein")
contents_12_meinall.forEach(function(contents_12_none){contents_12_none.style.display="none"});
contents_12_meinall[0].style.display="block"

function contents_12_mein(i){
	contents_12_meinall.forEach(function(contents_12_none){contents_12_none.style.display="none"});
	contents_12_meinall[(i-1)].style.display="block";
	//alert(i)
}

// contents_13
const contents_13_con_img = document.querySelectorAll(".contents_13_con_img");
const contents_13_con_img_gasoline = document.querySelectorAll(".contents_13_con_img_gasoline");
const contents_13_con_img_nline = document.querySelectorAll(".contents_13_con_img_nline");
const contents_13_circle_div = document.querySelectorAll(".contents_13_circle_div");
const contents_13_nline = document.querySelector(".contents_13_nline");
const contents_13_gasoline = document.querySelector(".contents_13_gasoline");
let i = 0;

let cimg = 0;

contents_13_con_img.forEach(function(contents_13_con_img){contents_13_con_img.style.display="none";});
contents_13_con_img[0].style.display="block";

function img_cirle(){

	if( cimg == 0 ){
		contents_13_con_img.forEach(function(contents_13_con_img){contents_13_con_img.style.display="none";});
		contents_13_con_img_gasoline[i].style.display="block";
	}
	else if( cimg == 1 ) {
				contents_13_con_img.forEach(function(contents_13_con_img){contents_13_con_img.style.display="none";});
				contents_13_con_img_nline[i].style.display="block";		
	}


	contents_13_circle_div.forEach(function(contents_13_cirle){contents_13_cirle.style.backgroundColor="#ccc";})
	contents_13_circle_div[i].style.backgroundColor="#002c5f";
}


function gasoline_1(){
	contents_13_con_img.forEach(function(contents_13_con_img){contents_13_con_img.style.display="none";});
	contents_13_con_img_gasoline[0].style.display="block";

	contents_13_gasoline.style.backgroundColor="#007fa8";
	contents_13_nline.style.backgroundColor="white";

}

function nline_1(){
	contents_13_con_img.forEach(function(contents_13_con_img){contents_13_con_img.style.display="none";});
	contents_13_con_img_nline[0].style.display="block";

	contents_13_gasoline.style.backgroundColor="white";
	contents_13_nline.style.backgroundColor="#007fa8";
}



function next_1(){
	i++;
	if ( i > 2 ) { i = 0; };

	if( cimg == 0 ){
		contents_13_con_img.forEach(function(contents_13_con_img){contents_13_con_img.style.display="none";});
		contents_13_con_img_gasoline[i].style.display="block";
	}
	else if( cimg == 1 ) {
		contents_13_con_img.forEach(function(contents_13_con_img){contents_13_con_img.style.display="none";});
		contents_13_con_img_nline[i].style.display="block";		
	}

	contents_13_circle_div.forEach(function(contents_13_circle_div){contents_13_circle_div.style.backgroundColor="#ccc"})
	contents_13_circle_div[i].style.backgroundColor="#002c5f";
}

function prev_1(){
	i--;
	if ( i < 0 ) { i = 2; };

	if( cimg == 0 ){
		contents_13_con_img.forEach(function(contents_13_con_img){contents_13_con_img.style.display="none";});
		contents_13_con_img_gasoline[i].style.display="block";
	}
	else if( cimg == 1 ) {
		contents_13_con_img.forEach(function(contents_13_con_img){contents_13_con_img.style.display="none";});
		contents_13_con_img_nline[i].style.display="block";		
	}

	contents_13_circle_div.forEach(function(contents_13_circle_div){contents_13_circle_div.style.backgroundColor="#ccc"})
	contents_13_circle_div[i].style.backgroundColor="#002c5f";
}


// contents_13_circle_right_fuel 버튼 눌르면 바뀜
const contetns_13_1_right = document.querySelectorAll(".contetns_13_1_right")
const contents_13_circle_right_1_div = document.querySelectorAll(".contents_13_circle_right_1_div")

contetns_13_1_right.forEach(function(contetns_13_1_right){contetns_13_1_right.style.display="none";});
contetns_13_1_right[0].style.display="block";

function contents_13_circle_right_fuel(a){
	 contetns_13_1_right.forEach(function(contetns_13_1_right){contetns_13_1_right.style.display="none";});
	 document.querySelector(".contents_13_2_"+a+"_display_none").style.display="block";

	 contents_13_circle_right_1_div.forEach(function(contents_13_circle_right_1_div){contents_13_circle_right_1_div.style.backgroundColor="#ccc"})
	 contents_13_circle_right_1_div[a].style.backgroundColor="#002c5f";
}

// contents_13_table_tire
const contetns_13_3_right = document.querySelectorAll(".contetns_13_3_right")
const contents_13_circle_right_2_div = document.querySelectorAll(".contents_13_circle_right_2_div")

contetns_13_3_right.forEach(function(contetns_13_3_right){contetns_13_3_right.style.display="none";});
contetns_13_3_right[0].style.display="block";

function contents_13_circle_right_tire(a){
	 contetns_13_3_right.forEach(function(contetns_13_3_right){contetns_13_3_right.style.display="none";});
	 document.querySelector(".contents_13_3_"+a+"_display_none").style.display="block";

	 contents_13_circle_right_2_div.forEach(function(contents_13_circle_right_2_div){contents_13_circle_right_2_div.style.backgroundColor="#ccc"})
	 contents_13_circle_right_2_div[a].style.backgroundColor="#002c5f";
}

// 이전 다음 클릭시 변경
const contnets_13_right_con = document.querySelectorAll(".contnets_13_right_con")
let l = 0;


function next_2(){
	l++;
	if ( l > 2 ) { l = 0; };

	contnets_13_right_con.forEach(function(contents_13_right_con){contents_13_right_con.style.display="none";})
	document.querySelector(".contents_13_con_"+l+"_table").style.display="block";

}

function prev_2(){
	l--;
	if ( l < 0 ) { l = 2; };

	contnets_13_right_con.forEach(function(contents_13_right_con){contents_13_right_con.style.display="none";})
	document.querySelector(".contents_13_con_"+l+"_table").style.display="block";
}

