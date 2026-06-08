/*
AF - Avaliação Final - Linguagens de Programação
Tema do Projeto: Saúde e Esporte
Projeto: VitalFit

Nome: Nicolas Santos
RA: 251218
Turma: SPAS044TSN1 - 3º Semestre

Professor: Abimael de Oliveira
Data de entrega: 07/06
*/

/* ==========================
   BOTÃO TOPO
========================== */

const btnTopo = document.querySelector("#btnTopo");

if(btnTopo){

    window.addEventListener("scroll",()=>{

        if(window.scrollY > 300){
            btnTopo.classList.add("mostrar");
        }else{
            btnTopo.classList.remove("mostrar");
        }

    });

    btnTopo.addEventListener("click",()=>{

        window.scrollTo({
            top:0,
            behavior:"smooth"
        });

    });

}

/* ==========================
   TEMA ESCURO
========================== */

const btnTema = document.querySelector("#btnTema");

if(btnTema){

    btnTema.addEventListener("click",()=>{

        document.body.classList.toggle("tema-escuro");

        if(document.body.classList.contains("tema-escuro")){
            btnTema.innerHTML = "☀️ Tema";
        }else{
            btnTema.innerHTML = "🌙 Tema";
        }

    });

}

/* ==========================
   VALIDAÇÃO FORMULÁRIO
========================== */

const formulario = document.querySelector("#formContato");

if(formulario){

    formulario.addEventListener("submit",(event)=>{

        event.preventDefault();

        const nome =
        document.querySelector("#nome").value.trim();

        const email =
        document.querySelector("#email").value.trim();

        const mensagem =
        document.querySelector("#mensagem").value.trim();

        if(
            nome === "" ||
            email === "" ||
            mensagem === ""
        ){

            alert(
                "Por favor, preencha todos os campos."
            );

            return;

        }

        alert(
            "Mensagem enviada com sucesso!"
        );

        formulario.reset();

    });

}

/* ==========================
   DESTAQUE NOS CARDS
========================== */

const cards = document.querySelectorAll(".card");

cards.forEach((card)=>{

    card.addEventListener("mouseenter",()=>{

        card.classList.add(
            "card-destaque-js"
        );

    });

    card.addEventListener("mouseleave",()=>{

        card.classList.remove(
            "card-destaque-js"
        );

    });

});

/* ==========================
   MÁSCARA TELEFONE
========================== */

const telefone =
document.querySelector("#telefone");

if(telefone){

    telefone.addEventListener("input",(e)=>{

        let valor =
        e.target.value.replace(/\D/g,"");

        valor = valor.replace(
            /^(\d{2})(\d)/g,
            "($1) $2"
        );

        valor = valor.replace(
            /(\d{5})(\d)/,
            "$1-$2"
        );

        e.target.value = valor;

    });

}