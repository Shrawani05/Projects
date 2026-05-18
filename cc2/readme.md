<!-- Create virtual machine(NEW) -->
Give name :VM1
Machine Folder:
Type:Linux
Version:Ubuntu 64-bit

<!-- To form a network -->
Go to File->Preferences->Network->Add NAT network

<!-- VM1 commands -->
login and password:vagrant
ifconfig
ping 172.168.2.5(ip adress of 2nd VM)
ls
touch transfer.txt
nano tranfer.txt->Enter text :Hey!How are you
press CTRLX+y+enter
cat transfer.txt
scp tranfer.txt vagrant@172.268.2.5:/home/vagrant
password:vagrant


<!-- VM2 commands -->
ls
ifconfig
ls/home
ls/home/vagrant
cat tranfer.txt