namespace ControleGastos.API.Models;

public class Pessoa
{
    public int Id { get; set; }
    public string Nome { get; set; } = string.Empty;
    public int Idade { get; set; }

    // Navigation property for cascading deletes
    public ICollection<Transacao> Transacoes { get; set; } = new List<Transacao>();
}
