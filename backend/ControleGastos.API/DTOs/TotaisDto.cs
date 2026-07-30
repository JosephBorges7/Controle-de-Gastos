namespace ControleGastos.API.DTOs;

/// <summary>
/// Representa o total financeiro de uma pessoa individual.
/// </summary>
public class TotalPessoaDto
{
    public int Id { get; set; }
    public string Nome { get; set; } = string.Empty;
    public decimal TotalReceitas { get; set; }
    public decimal TotalDespesas { get; set; }
    public decimal Saldo { get; set; }
}

/// <summary>
/// Representa o consolidado financeiro geral de todas as pessoas.
/// </summary>
public class TotaisGeraisDto
{
    public IEnumerable<TotalPessoaDto> Pessoas { get; set; } = new List<TotalPessoaDto>();
    public decimal TotalReceitasGeral { get; set; }
    public decimal TotalDespesasGeral { get; set; }
    public decimal SaldoLiquidoGeral { get; set; }
}
