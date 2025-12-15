{\rtf1\ansi\ansicpg1252\cocoartf2867
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fnil\fcharset0 Menlo-Regular;}
{\colortbl;\red255\green255\blue255;\red91\green91\blue91;\red25\green25\blue25;\red233\green233\blue233;
\red70\green137\blue204;\red212\green212\blue212;\red194\green126\blue101;\red54\green192\blue160;\red167\green197\blue152;
}
{\*\expandedcolortbl;;\cssrgb\c43137\c43137\c43137;\cssrgb\c12941\c12941\c12941;\cssrgb\c92941\c92941\c92941;
\cssrgb\c33725\c61176\c83922;\cssrgb\c86275\c86275\c86275;\cssrgb\c80784\c56863\c47059;\cssrgb\c23922\c78824\c69020;\cssrgb\c70980\c80784\c65882;
}
\margl1440\margr1440\vieww28260\viewh16940\viewkind0
\deftab720
\pard\pardeftab720\partightenfactor0

\f0\fs24 \cf2 \cb3 \expnd0\expndtw0\kerning0
\outl0\strokewidth0 \strokec2 // Scroll reveal animation\cf4 \cb1 \strokec4 \
\pard\pardeftab720\partightenfactor0
\cf5 \cb3 \strokec5 const\cf4 \strokec4  reveals \cf6 \cb3 \strokec6 =\cf4 \cb3 \strokec4  document\cf6 \cb3 \strokec6 .\cf4 \cb3 \strokec4 querySelectorAll\cf6 \cb3 \strokec6 (\cf7 \cb3 \strokec7 '.reveal'\cf6 \cb3 \strokec6 );\cf4 \cb1 \strokec4 \
\
\cf5 \cb3 \strokec5 const\cf4 \strokec4  observer \cf6 \cb3 \strokec6 =\cf4 \cb3 \strokec4  \cf5 \strokec5 new\cf4 \strokec4  \cf8 \cb3 \strokec8 IntersectionObserver\cf6 \cb3 \strokec6 (\cf4 \cb3 \strokec4 entries \cf6 \cb3 \strokec6 =>\cf4 \cb3 \strokec4  \cf6 \cb3 \strokec6 \{\cf4 \cb1 \strokec4 \
\pard\pardeftab720\partightenfactor0
\cf4 \cb3   entries\cf6 \cb3 \strokec6 .\cf4 \cb3 \strokec4 forEach\cf6 \cb3 \strokec6 (\cf4 \cb3 \strokec4 entry \cf6 \cb3 \strokec6 =>\cf4 \cb3 \strokec4  \cf6 \cb3 \strokec6 \{\cf4 \cb1 \strokec4 \
\cb3     \cf5 \strokec5 if\cf4 \strokec4  \cf6 \cb3 \strokec6 (\cf4 \cb3 \strokec4 entry\cf6 \cb3 \strokec6 .\cf4 \cb3 \strokec4 isIntersecting\cf6 \cb3 \strokec6 )\cf4 \cb3 \strokec4  \cf6 \cb3 \strokec6 \{\cf4 \cb1 \strokec4 \
\cb3       entry\cf6 \cb3 \strokec6 .\cf4 \cb3 \strokec4 target\cf6 \cb3 \strokec6 .\cf4 \cb3 \strokec4 classList\cf6 \cb3 \strokec6 .\cf4 \cb3 \strokec4 add\cf6 \cb3 \strokec6 (\cf7 \cb3 \strokec7 'active'\cf6 \cb3 \strokec6 );\cf4 \cb1 \strokec4 \
\cb3     \cf6 \cb3 \strokec6 \}\cf4 \cb1 \strokec4 \
\cb3   \cf6 \cb3 \strokec6 \});\cf4 \cb1 \strokec4 \
\pard\pardeftab720\partightenfactor0
\cf6 \cb3 \strokec6 \},\cf4 \cb3 \strokec4  \cf6 \cb3 \strokec6 \{\cf4 \cb3 \strokec4  threshold\cf6 \cb3 \strokec6 :\cf4 \cb3 \strokec4  \cf9 \cb3 \strokec9 0.15\cf4 \cb3 \strokec4  \cf6 \cb3 \strokec6 \});\cf4 \cb1 \strokec4 \
\
\pard\pardeftab720\partightenfactor0
\cf4 \cb3 reveals\cf6 \cb3 \strokec6 .\cf4 \cb3 \strokec4 forEach\cf6 \cb3 \strokec6 (\cf4 \cb3 \strokec4 el \cf6 \cb3 \strokec6 =>\cf4 \cb3 \strokec4  observer\cf6 \cb3 \strokec6 .\cf4 \cb3 \strokec4 observe\cf6 \cb3 \strokec6 (\cf4 \cb3 \strokec4 el\cf6 \cb3 \strokec6 ));\cf4 \cb1 \strokec4 \
\
\pard\pardeftab720\partightenfactor0
\cf2 \cb3 \strokec2 // Background audio (plays after first click)\cf4 \cb1 \strokec4 \
\pard\pardeftab720\partightenfactor0
\cf5 \cb3 \strokec5 const\cf4 \strokec4  audio \cf6 \cb3 \strokec6 =\cf4 \cb3 \strokec4  document\cf6 \cb3 \strokec6 .\cf4 \cb3 \strokec4 getElementById\cf6 \cb3 \strokec6 (\cf7 \cb3 \strokec7 "bg-audio"\cf6 \cb3 \strokec6 );\cf4 \cb1 \strokec4 \
\
\pard\pardeftab720\partightenfactor0
\cf4 \cb3 document\cf6 \cb3 \strokec6 .\cf4 \cb3 \strokec4 addEventListener\cf6 \cb3 \strokec6 (\cf7 \cb3 \strokec7 "click"\cf6 \cb3 \strokec6 ,\cf4 \cb3 \strokec4  \cf6 \cb3 \strokec6 ()\cf4 \cb3 \strokec4  \cf6 \cb3 \strokec6 =>\cf4 \cb3 \strokec4  \cf6 \cb3 \strokec6 \{\cf4 \cb1 \strokec4 \
\cb3   \cf5 \strokec5 if\cf4 \strokec4  \cf6 \cb3 \strokec6 (\cf4 \cb3 \strokec4 audio \cf6 \cb3 \strokec6 &&\cf4 \cb3 \strokec4  audio\cf6 \cb3 \strokec6 .\cf4 \cb3 \strokec4 paused\cf6 \cb3 \strokec6 )\cf4 \cb3 \strokec4  \cf6 \cb3 \strokec6 \{\cf4 \cb1 \strokec4 \
\cb3     audio\cf6 \cb3 \strokec6 .\cf4 \cb3 \strokec4 volume \cf6 \cb3 \strokec6 =\cf4 \cb3 \strokec4  \cf9 \cb3 \strokec9 0.15\cf6 \strokec6 ;\cf4 \cb1 \strokec4 \
\cb3     audio\cf6 \cb3 \strokec6 .\cf4 \cb3 \strokec4 play\cf6 \cb3 \strokec6 ().\cf5 \cb3 \strokec5 catch\cf6 \cb3 \strokec6 (()\cf4 \cb3 \strokec4  \cf6 \cb3 \strokec6 =>\cf4 \cb3 \strokec4  \cf6 \cb3 \strokec6 \{\});\cf4 \cb1 \strokec4 \
\cb3   \cf6 \cb3 \strokec6 \}\cf4 \cb1 \strokec4 \
\pard\pardeftab720\partightenfactor0
\cf6 \cb3 \strokec6 \},\cf4 \cb3 \strokec4  \cf6 \cb3 \strokec6 \{\cf4 \cb3 \strokec4  once\cf6 \cb3 \strokec6 :\cf4 \cb3 \strokec4  \cf5 \strokec5 true\cf4 \strokec4  \cf6 \cb3 \strokec6 \});\cf4 \cb1 \strokec4 \
\
}