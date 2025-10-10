create database login_unipite;
use login_unipite;
create table test(
id int auto_increment primary key,
username varchar(100) not null unique,
password varchar(250) not null
);

insert into test(username,password)
values('m1234',1234);

