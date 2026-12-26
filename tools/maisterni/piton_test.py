x = 5
x = x + 3
print(x, x/2, x//3, x%3, 2**10, 2**-1, -7//2, -7%3)
team = ["Ада", "Бо", "Кіра"]
print(team[1], team[-1], team[0:2], len(team))
a="5";b="3"
print(a+b, a*3)
n=4
print("Бали: %d із %s, %.2f" % (n, "ста", 3.14159))
def greet(name, hi="Вітаю"):
    return hi + ", " + name + "!"
print(greet("Ада"), greet("Бо", hi="Привіт"))
for i in range(2, 11, 4): print(i, end=" ")
print()
s = 0
i = 1
while i < 20:
    i = i * 2
    if i == 8: continue
    s += i
print(i, s)
d = {"a": 1, "b": [1,2]}
d["c"] = 3.0
for k, v in d.items():
    print(k, v)
print(d, d.get("z", 0), "a" in d, list(d.keys()))
print([x*x for x in range(6) if x % 2], sorted([3,1,2], reverse=True), sorted(["Бо","Ада"], key=lambda t: len(t)))
print(f"{x:05d}|{3.14159:.2f}|{'ок':>5}|{1000000:,}|{team[0]!s}" )
try:
    print(1/0)
except ZeroDivisionError as e:
    print("нуль")
finally:
    print("кінець")
t = (1, 2, 3)
q, w, e = t
print(q+w+e, t, (1,), t[1:], t.count(2))
text = "Привіт, світ і кіт"
print(text.split(), text.upper(), text.replace("і", "I"), text.find("світ"), text.count("і"), "-".join(["a","b"]))
print(round(2.5), round(3.14159, 2), round(7/3, 1), int(3.9), float("2.5"), str(12)+"x", abs(-3), max(1,5,2), min([4,2]), sum([1,2,3]))
print(True and False or not False, 1 < 2 < 3, None is None, 5 if 2>1 else 6)
L=[5,3,8,1]
for i in range(len(L)):
    for j in range(len(L)-1-i):
        if L[j] > L[j+1]:
            L[j], L[j+1] = L[j+1], L[j]
print(L, L[::-1])
L.append(9); L.insert(0, 7); L.remove(3); print(L.pop(), L, L.index(8))
print(type(5), type("a"), 0.1+0.2, 1e-7, 1e20, 10/5)
class Cat:
    def __init__(self, n):
        self.n = n
    def say(self):
        return self.n + " мяв"
c = Cat("Мурко"); print(c.say())
import math, random
print(math.sqrt(16), math.pi, math.ceil(2.1), math.floor(-2.1))
print(list(enumerate(["a","b"])), list(zip([1,2],[3,4])), set([1,1,2]), {1:2}, any([0,1]), "abc"[::-1], "%5.1f|" % 2.25)
def f(*a):
    return sum(a)
print(f(1,2,3), list(range(3)), "x" not in "abc")
print("{} і {}".format(1, "два"), "{:.1f}".format(2.345), "a\tb", 'it\'s', "Ada".center(9, "*"), "7".zfill(3))
