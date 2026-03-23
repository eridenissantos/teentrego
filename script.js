let dados = JSON.parse(localStorage.getItem('dados')) || []

const form = document.getElementById('form')

function moeda(v){
    return v.toLocaleString('pt-BR',{style:'currency',currency:'BRL'})
}

form.addEventListener('submit', e => {
    e.preventDefault()

    const item = {
        empresa: empresa.value,
        bairro: bairro.value,
        valor: Number(valor.value),
        tipo: pagamento.value
    }

    dados.push(item)
    localStorage.setItem('dados', JSON.stringify(dados))

    form.reset()
    atualizar()
})

function atualizar(){
    let faturamento=0, despesas=0, dinheiro=0, pix=0, receber=0, entregas=0
    let html=""

    dados.forEach((d,index)=>{
        html += `
        <tr>
            <td>${d.empresa}</td>
            <td>${d.bairro}</td>
            <td>${moeda(d.valor)}</td>
            <td>${d.tipo}</td>
            <td><button type="button" onclick="remover(${index})">Excluir</button></td>
        </tr>
        `

        if(d.tipo !== 'despesa'){
            faturamento += d.valor
            entregas++
        }

        if(d.tipo === 'despesa') despesas += d.valor
        if(d.tipo === 'dinheiro') dinheiro += d.valor
        if(d.tipo === 'pix') pix += d.valor
        if(d.tipo === 'pendente') receber += d.valor
    })

    let lucro = faturamento - despesas - receber

    document.getElementById('lista').innerHTML = html
    document.getElementById('faturamento').innerText = moeda(faturamento)
    document.getElementById('lucro').innerText = moeda(lucro)
    document.getElementById('despesas').innerText = moeda(despesas)
    document.getElementById('receber').innerText = moeda(receber)
    document.getElementById('dinheiro').innerText = moeda(dinheiro)
    document.getElementById('pix').innerText = moeda(pix)
    document.getElementById('entregas').innerText = entregas
}

function exportar(){
    let texto = "RELATÓRIO DO DIA\n\n"

    // ✅ CRIAR DATA E HORA
    const agora = new Date()
    const hora = agora.toTimeString().split(' ')[0].replace(/:/g, '-')

    const nomeArquivo = `relatorio_${agora.getFullYear()}-${agora.getMonth()+1}-${agora.getDate()}_${hora}.txt`

    dados.forEach(d=>{
        texto += `${d.empresa} - ${d.bairro} - ${moeda(d.valor)} - ${d.tipo}\n`
    })

    texto += "\n"
    texto += "Faturamento: " + document.getElementById('faturamento').innerText + "\n"
    texto += "Lucro: " + document.getElementById('lucro').innerText + "\n"
    texto += "Despesas: " + document.getElementById('despesas').innerText + "\n"
    texto += "A Receber: " + document.getElementById('receber').innerText + "\n"
    texto += "Total Entregas: " + document.getElementById('entregas').innerText + "\n"

    const blob = new Blob(["\uFEFF" + texto], { type: 'text/plain;charset=utf-8;' })

    const link = document.createElement('a')
    link.href = URL.createObjectURL(blob)
    link.download = nomeArquivo
    link.click()
}
function limparTudo(){
    if(confirm("Tem certeza que deseja apagar TODOS os dados?")){
        localStorage.removeItem('dados')
        dados = []
        atualizar()
    }
}

function remover(index){
    if(confirm("Deseja excluir este registro?")){
        dados.splice(index,1)
        localStorage.setItem('dados', JSON.stringify(dados))
        atualizar()
    }
}

atualizar()

