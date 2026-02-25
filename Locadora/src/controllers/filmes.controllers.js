const db = require("../datas/connection");

const listarfilmes = async (req, res) =>{
    const lista = await db.query("select * from filmes; ");
    res.json(lista[0]).end();
}
const buscarfilme =  async (req, res) =>{
    const id = req.params.id;
    const filme = await db.query("select * from filmes where id = " + id);
    res.send(filme[0][0]).end();
}
const cadastrarfilme = async (req, res) =>{
    const {titulo, categoria, preco} = req.body;
    const novofilme = await db.query("insert into filmes values (default, ?, ?, ?)", [titulo, categoria, preco]);
    const filme = {
        id: novofilme[0].insertId,
        titulo: titulo,
        categoria: categoria,
        preco: preco
    }
    res.json(filme).status(201).end();
}
const excluirfilme = async (req, res) =>{
    const id = req.params.id;
    try{
        const remove = await db.query("delete * from filmes where id = ?", [id]);
        console.log(remove);
        res.status(200).end();
    }catch(error){
        console.log(error);
        const err = {msg: ""};
        if(error.errno == 1064){
            err.msg = "Filme possui registros";
        }
        res.status(500).json(err).end();
    }
}
const atualizarfilme = async (req, res)=>{
    const {id, titulo, categoria, preco} = req.body;
    try{
        const update = await db.query("update filmes set titulo = ?, categoria = ?, preco = ? where id = ?",[titulo, categoria, preco, id]);
        const info = {msg: ""};
        if(update[0].affectedRows === 1){
            info.msg = "Atualizado com sucesso";
        }else if(update[0].affectedRows === 0){
            info.msg = "Filme não encontrado";
        }
        res.status(200).json(info).end();
    }catch(error){
        console.log(error);
        res.status(500).end();
    }
}
    const quantidadelccscategoria = async (req, res) => {
    const resultado = await db.query("SELECT filmes.categoria, COUNT(locacoes.id) AS total_de_locacoes FROM locacoes INNER JOIN filmes ON locacoes.filme_id = filmes.id GROUP BY filmes.categoria");

    res.json(resultado[0]).end();
}
const faturamentopcategoria = async (req, res) => {
    const consulta = await db.query("SELECT filmes.categoria, SUM(filmes.preco) AS faturamento_total FROM locacoes INNER JOIN filmes ON locacoes.filme_id = filmes.id GROUP BY filmes.categoria");

    res.json(consulta[0]).end();
}
module.exports = {
    listarfilmes,
    buscarfilme,
    cadastrarfilme,
    excluirfilme,
    atualizarfilme,
    quantidadelccscategoria,
    faturamentopcategoria
}
