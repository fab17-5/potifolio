<script>
        function enviarWats(event) {
            event.preventDefault()
            
        const nome =  document.getElementById('nome').value;
        const mensagem =  document.getElementById('mensagem').value;
        const telefone =  '393455883286'

        const texto = `ola, me chamo ${nome},${mensagem}`
        const msgformatada =encodeURIComponent(texto)


        const URL = `https://wa.me/${telefone}?text=${msgformatada}`
        Window.open(url, '_blank')
        }

    </script>  