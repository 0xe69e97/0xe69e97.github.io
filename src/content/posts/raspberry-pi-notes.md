---
title: "玩玩树莓派"
subtitle: "树莓派系统烧录、无屏幕 SSH 连接与 Wi-Fi 配置折腾记录"
description: "记录从零折腾树莓派的实操过程，包括系统镜像写入、开启 SSH 远程登录、配置无线网络以及常见踩坑排查。"
date: 2020-11-27
category: "技术手记"
tags: ["Linux", "树莓派", "折腾笔记"]
featured: false
readingTime: "2 分钟阅读"
wordCount: 603
---

## 烧录树莓派系统

记录一下烧录树莓派系统的过程，方便下次重制系统时查阅

原因：因为我的树莓派吃灰过多，导致开机七彩屏，查了查资料说是得重新烧系统才可以

## 准备道具

- 一个电脑
- 读卡器
- 一个 SD 卡

## 1. 下载系统

先去[官网](https://www.raspberrypi.org/software/)去下载一下工具，我用的 Mac 所以下载的是 Mac 版本的工具

下载完成后安装

![raspberryPIOS](/images/posts/raspberry-pi-notes/Xnip2020-11-23_16-50-06.jpeg)

## 2. 选择你要安装的系统和盘

左侧的是选择系统版本，右侧的是选择你的 SD 卡位置

![](/images/posts/raspberry-pi-notes/Xnip2020-11-23_16-54-06.jpeg)

我选择的是树莓派的系统

![](/images/posts/raspberry-pi-notes/Xnip2020-11-23_16-55-55.jpeg)

由于我就插入了一个 SD 卡 所以就只有一个

![](/images/posts/raspberry-pi-notes/Xnip2020-11-23_16-57-05.jpeg)

然后点击 `WRITE` 开始烧录

![](/images/posts/raspberry-pi-notes/Xnip2020-11-23_16-58-09.jpeg)

会格式化掉 SD 卡的内容以及会跟你要系统权限，我们一路 OK 点下去就好，开始安装。。。等待

![](/images/posts/raspberry-pi-notes/Xnip2020-11-23_16-59-12.jpeg)

完成之后，即可将 SD 卡插入树莓派中开机体验。


## 异常处理

例如在烧录的时候报了各种各样的错误的时候，可以先格式化一下 SD 卡，用 Mac 的磁盘工具格式化成 ExFAT 格式即可

![](/images/posts/raspberry-pi-notes/Xnip2020-11-23_17-40-08.jpeg)

## 树莓派通过命令行来连接 WI-FI

我的树莓派型号是 `树莓派 3B+`，目前连接 `WPA2` WI-FI 是可以的，也可以通过企业 WI-FI 来连接，具体配置如下

## 连接普通 WPA2 WI-FI 方法

- 首先先用 `sudo` 权限编辑 `/etc/wpa_supplicant/wpa_supplicant.conf` 文件，内容大致如下

```shell
ctrl_interface=DIR=/var/run/wpa_supplicant GROUP=netdev
update_config=1
country=CN

network={
  ssid="your_network_name"
  psk="your_password"
  key_mgmt=WPA-PSK
}
```


## 设置 Wi-Fi 优先级

```shell
network={
  ssid="your_AP_name1"
  psk="password1"
  priority=1
  id_str="Home1"
}

network={
  ssid="your_AP_name2"
  psk="password2"
  priority=2
  id_str="Home2"
}
```

其中 `priority` 项用于设置优先级，该值**越大**则优先级**越高**。

## 连接隐藏 WI-FI

隐藏 WIFI 不能被自动搜索到，需要手动添加连接。

```shell
network={
  ssid="your_AP_name"
  scan_ssid=1
  psk="password"
}
```

## 连接企业级 WPA2 WI-FI 方法

- 步骤同上，具体为 `network` 配置内容不同

```shell
network={
  ssid="your_network_name"
  key_mgmt=WPA-EAP
  pairwise=CCMP TKIP
  group=CCMP TKIP
  eap=PEAP
  identity="your_username"
  password="your_password"
  phase1="peaplabel=auto pepver=auto"
  phase2="MSCHAPV2"
}
```

<div class="callout callout-tip">
<p><strong>提示</strong></p>
<p>重启树莓派即可自动连接 WI-FI <code>sudo reboot</code></p>
</div>

树莓派刚烧录完系统，通过 SSH 进行登录出现 `ssh: connect to host 10.252.118.230 port 22: Connection refused`，是因为树莓派没有开启 SSH 服务导致

立即开启 SSH 服务

```
systemctl start sshd.service 
```

开机自启动 SSH 服务

```
systemctl enable sshd.service 
```
