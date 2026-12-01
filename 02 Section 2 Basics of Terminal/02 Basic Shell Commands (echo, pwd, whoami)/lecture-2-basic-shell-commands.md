# Lecture 2: Basic Shell Commands

## 1. `echo`

The `echo` command prints text or variable values in the terminal.

```bash
echo "Hello World"
echo Start
```

## 2. `pwd`

The `pwd` command displays the current working directory.

```bash
pwd
```

## 3. `whoami`

The `whoami` command displays the current username.

```bash
whoami
```

## 4. Shell Variables

Variables store values that can be used later in a script.

```bash
num1=5
num2=4
```

**Important:** Do not use spaces around `=` when assigning variables.

Correct: `num1=5`

Incorrect: `num1 = 5`

Use `$` to access a variable's value.

```bash
echo $num1
```

## 5. Arithmetic in Bash

Use `$(( ))` to perform arithmetic calculations.

```bash
num1=5
num2=4
sum=$((num1 + num2))

echo $sum
```

Output:

```text
9
```

## 6. Printing Variables in a Sentence

Double quotes allow variable values to be included in a string.

```bash
echo "The sum of $num1 and $num2 is: $sum"
```

Output:

```text
The sum of 5 and 4 is: 9
```

## 7. Creating and Running a Bash Script

Save your commands in a file named `test.sh`.

```bash
echo Start
num1=5
num2=4
sum=$((num1 + num2))
echo $sum
echo "The sum of $num1 and $num2 is: $sum"
echo End
```

### Method 1: Run using Bash

```bash
bash test.sh
```

### Method 2: Run using `./`

```bash
chmod +x test.sh
./test.sh
```

- `bash test.sh` runs the script using Bash.
- `chmod +x test.sh` adds execute permission.
- `./test.sh` runs the script from the current directory.
- `./ test.sh` is incorrect because there is a space after `./`.

**Note:** Make sure you are in the directory containing `test.sh`. Use `pwd` to check your current directory and `ls` to list its files.

## 8. Complete Example

```bash
echo Start

num1=5
num2=4
sum=$((num1 + num2))

echo $sum
echo "The sum of $num1 and $num2 is: $sum"

echo End
```

Output:

```text
Start
9
The sum of 5 and 4 is: 9
End
```

## Key Takeaways

- `echo` prints text and values.
- `pwd` displays the current directory.
- `whoami` displays the username.
- `$variable` accesses a variable's value.
- `$(( ))` performs arithmetic.
- Bash scripts use the `.sh` extension by convention.
- Use `bash filename.sh` or `./filename.sh` to execute a script.
