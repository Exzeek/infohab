"""Числівник з іменником: pl(1, "тема", "теми", "тем") → «1 тема», pl(4, …) → «4 теми», pl(12, …) → «12 тем».
klasiv([2, 9]) → «2–9 класів», klasiv([9]) → «9 класу» (родовий відмінок: «матеріали для …»)."""
def forma(n, a, b, c):
    m, h = n % 10, n % 100
    return a if m == 1 and h != 11 else b if 2 <= m <= 4 and not 12 <= h <= 14 else c
def pl(n, a, b, c): return f"{n} {forma(n, a, b, c)}"
def klasiv(ks):
    f = lambda k: '11' if k == 10 else str(k)
    return f"{min(ks)}–{f(max(ks))} класів" if min(ks) != max(ks) else ('10–11 класів' if ks[0] == 10 else f"{ks[0]} класу")
