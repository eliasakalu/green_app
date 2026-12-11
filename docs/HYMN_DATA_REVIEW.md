# Hymn data to review

For the hymn department. These need someone who knows the hymns, so they were not
changed. Run `npm run hymns:check` for an up-to-date list.

## Hymns without a recording (2)

The app shows these as "lyrics only". Add the `.opus` file and an `audio_url` line to make them playable.

- #173 እሰይ ደስ ደስ ይበላችሁ: no recording, shown as lyrics only
- #192 ቡሄ በሉ: no recording, shown as lyrics only

## Lyric times that do not fit the recording (20)

The app shows these lyrics as plain text. Correct the timestamps to get highlighting back.

- #3 ኩሉ ዘፈቀደ: last lyric at 105s but recording is 65.1s (no highlighting)
- #9 ሃሌሉያ ሰላም ዘአብ: lyric timestamps out of order (no highlighting)
- #34 ሥላሴን አመስግኑ: last lyric at 129s but recording is 129s (no highlighting)
- #55 የሥላሴን መንበር: last lyric at 166s but recording is 144.4s (no highlighting)
- #63 ወወጽሐ በሰላም: last lyric at 25s but recording is 17.8s (no highlighting)
- #94 ጥምቀተ ባሕር: last lyric at 120s but recording is 117.3s (no highlighting)
- #129 ቃና ዘገሊላ: last lyric at 210s but recording is 172.2s (no highlighting)
- #130 ደመቀ አበራልን: last lyric at 200s but recording is 119.6s (no highlighting)
- #132 ሁለቱም አንድ ሆኑ ዛሬ: last lyric at 160s but recording is 154.6s (no highlighting)
- #136 ንጽሕት ድንግል: last lyric at 200s but recording is 157.9s (no highlighting)
- #140 ይትባረክ እንደ አብርሃም: last lyric at 180s but recording is 144.4s (no highlighting)
- #145 ይህን ላደረገ: last lyric at 190s but recording is 180s (no highlighting)
- #148 አጅቡት በእልልታ: last lyric at 200s but recording is 129.2s (no highlighting)
- #159 የቃናው ደስታ: last lyric at 180s but recording is 172.7s (no highlighting)
- #191 ዮሐንስኒ ያጠምቅ: last lyric at 200s but recording is 142.3s (no highlighting)
- #197 ታቦር አበራ: last lyric at 300s but recording is 271.7s (no highlighting)
- #268 ሶበ ሰማዕነ: last lyric at 160s but recording is 153.8s (no highlighting)
- #321 እንደ እግዚአብሔር ያለ: last lyric at 200s but recording is 160.2s (no highlighting)
- #336 አማን በአማን አማኑኤል ተመስገን: last lyric at 200s but recording is 155.9s (no highlighting)
- #339 ደስ ይበለን: last lyric at 170s but recording is 150.7s (no highlighting)

## Lyric times that look like placeholders (103)

The lines are evenly spaced, so the highlight probably does not match the singing.

- #33 ኢትግድፈነ: evenly spaced timestamps (every 20s), probably a placeholder
- #37 የኃያላን ኃያል: evenly spaced timestamps (every 20s), probably a placeholder
- #40 ዘሰማይ ገብረ: evenly spaced timestamps (every 10s), probably a placeholder
- #46 ዘእምቅድመ ዓለም: evenly spaced timestamps (every 10s), probably a placeholder
- #49 አሳተ ጽርሑ: evenly spaced timestamps (every 10s), probably a placeholder
- #57 ሖረ ኢየሱስ: evenly spaced timestamps (every 10s), probably a placeholder
- #93 ከድንግል ተወልዶ: evenly spaced timestamps (every 15s), probably a placeholder
- #97 ዮሐንስኒ ያጠምቅ: evenly spaced timestamps (every 15s), probably a placeholder
- #102 ቃና ዘገሊላ: evenly spaced timestamps (every 12s), probably a placeholder
- #107 አዳምን ያልተወው: evenly spaced timestamps (every 15s), probably a placeholder
- #127 ድንቅ ነው በጣም: evenly spaced timestamps (every 20s), probably a placeholder
- #128 ደስ ይበለን(አመላለስ): evenly spaced timestamps (every 20s), probably a placeholder
- #133 ደስ አለው ጌታ: evenly spaced timestamps (every 15s), probably a placeholder
- #135 ኑ ተመልከቱልኝ: evenly spaced timestamps (every 20s), probably a placeholder
- #141 ሶበ ሰማእነ: evenly spaced timestamps (every 20s), probably a placeholder
- #143 ደስ አላቸው (በዝማሬ)( አመላለስ): evenly spaced timestamps (every 30s), probably a placeholder
- #153 ሥላሴ ይባርኳችሁ: evenly spaced timestamps (every 25s), probably a placeholder
- #154 ደስ ይበለን (አምላክ አለ መሐላችን): evenly spaced timestamps (every 30s), probably a placeholder
- #156 በክብር ዙፋኑ: evenly spaced timestamps (every 20s), probably a placeholder
- #165 ጸሊ ኀበ አምላክ: evenly spaced timestamps (every 5s), probably a placeholder
- #166 ባርክ ለነ: evenly spaced timestamps (every 5s), probably a placeholder
- #168 መስከረም ጠባ: evenly spaced timestamps (every 5s), probably a placeholder
- #185 የአዋጅ ነጋሪ: evenly spaced timestamps (every 25s), probably a placeholder
- #186 ምን ሰማ ዮሐንስ: evenly spaced timestamps (every 30s), probably a placeholder
- #202 መስቀል ብርሃን(ወሀቤ): evenly spaced timestamps (every 5s), probably a placeholder
- #203 መስቀል ኃይልነ: evenly spaced timestamps (every 5s), probably a placeholder
- #204 ጸጋ ነሣእነ: evenly spaced timestamps (every 5s), probably a placeholder
- #207 ይቤሎሙ ኢየሱስ: evenly spaced timestamps (every 5s), probably a placeholder
- #211 መስቀል ኃይላችን: evenly spaced timestamps (every 5s), probably a placeholder
- #212 ደስ ይበለን እልል በሉ: evenly spaced timestamps (every 5s), probably a placeholder
- #213 ዕጸ መስቀል የክብር: evenly spaced timestamps (every 5s), probably a placeholder
- #214 ለዕጸ መስቀሉ እንሰገድ: evenly spaced timestamps (every 5s), probably a placeholder
- #215 መስቀል ቤዛችን: evenly spaced timestamps (every 5s), probably a placeholder
- #224 በመስቀልከ (ኧኸ): evenly spaced timestamps (every 10s), probably a placeholder
- #226 ይትቀደስ ስምከ: evenly spaced timestamps (every 5s), probably a placeholder
- #229 በመስቀሉ ወበቃሉ: evenly spaced timestamps (every 5s), probably a placeholder
- #230 መስቀል ተመርኩዘን: evenly spaced timestamps (every 5s), probably a placeholder
- #231 አለው አለው ሞገስ: evenly spaced timestamps (every 5s), probably a placeholder
- #232 ኀበ ቀራንዮ: evenly spaced timestamps (every 5s), probably a placeholder
- #233 መስቀል አበባ: evenly spaced timestamps (every 5s), probably a placeholder
- #234 አየኸው ደመራ: evenly spaced timestamps (every 5s), probably a placeholder
- #237 ሐነጽዋ ለቤተክርስቲያን: evenly spaced timestamps (every 5s), probably a placeholder
- #238 እሌኒ ንግሥት: evenly spaced timestamps (every 5s), probably a placeholder
- #244 ርዕዩ እበያ: evenly spaced timestamps (every 10s), probably a placeholder
- #247 ጸበለ ቤትኪ: evenly spaced timestamps (every 10s), probably a placeholder
- #262 የምሥራች ደስ ይበለን: evenly spaced timestamps (every 15s), probably a placeholder
- #263 እሰይ እሰይ ተወለደ: evenly spaced timestamps (every 15s), probably a placeholder
- #264 አንቺ አንቺ ቤተልሔም: evenly spaced timestamps (every 15s), probably a placeholder
- #265 ሰብአ ሰገል መጡ: evenly spaced timestamps (every 20s), probably a placeholder
- #266 በጎል በጎል: evenly spaced timestamps (every 20s), probably a placeholder
- #267 አሁን ተገለጸ: evenly spaced timestamps (every 20s), probably a placeholder
- #303 ይበራል በክንፉ: evenly spaced timestamps (every 10s), probably a placeholder
- #304 አምላከ እስራኤል: evenly spaced timestamps (every 10s), probably a placeholder
- #306 ቅዱስ ሚካኤል ነፍሴ ሲጨነቅ: evenly spaced timestamps (every 15s), probably a placeholder
- #317 ፈተና ቢገጥማት: evenly spaced timestamps (every 15s), probably a placeholder
- #318 ሚካኤል ሐመልማለ ወርቅ (2): evenly spaced timestamps (every 15s), probably a placeholder
- #319 ኦ ሚካኤል: evenly spaced timestamps (every 15s), probably a placeholder
- #322 የወደደኝ ጌታ: evenly spaced timestamps (every 30s), probably a placeholder
- #326 አድርገህልኛልና: evenly spaced timestamps (every 30s), probably a placeholder
- #329 እግዚአብሔር ሆይ እርዳኝ: evenly spaced timestamps (every 30s), probably a placeholder
- #333 ኀበ ቀራንዮ: evenly spaced timestamps (every 30s), probably a placeholder
- #335 የኃያላን ኃያል: evenly spaced timestamps (every 40s), probably a placeholder
- #341 ከክርስቶስ ፍቅር: evenly spaced timestamps (every 30s), probably a placeholder
- #343 እምነ እምነ ንኢ: evenly spaced timestamps (every 5s), probably a placeholder
- #346 ደስ ይበልሽ: evenly spaced timestamps (every 5s), probably a placeholder
- #347 ማርያም ሥነ ተክለ ጽጌ: evenly spaced timestamps (every 5s), probably a placeholder
- #350 እስከ ማእዜኑ: evenly spaced timestamps (every 5s), probably a placeholder
- #357 እንዘ ተኃቅፊዩ ቁ 1: evenly spaced timestamps (every 5s), probably a placeholder
- #359 ምዕረ በገቦኪ: evenly spaced timestamps (every 5s), probably a placeholder
- #361 ትሕትናሽ ግሩም: evenly spaced timestamps (every 5s), probably a placeholder
- #364 ይዌድስዋ መላእክት: evenly spaced timestamps (every 5s), probably a placeholder
- #365 ገብርኤል መልአክ: evenly spaced timestamps (every 5s), probably a placeholder
- #366 ክንፉ ጸለላ: evenly spaced timestamps (every 5s), probably a placeholder
- #367 ኦ ድንግል: evenly spaced timestamps (every 5s), probably a placeholder
- #368 ማኀደረ መለኮት: evenly spaced timestamps (every 5s), probably a placeholder
- #369 የኪዳን ጽላት: evenly spaced timestamps (every 5s), probably a placeholder
- #370 በጽሐ ሠናይ: evenly spaced timestamps (every 5s), probably a placeholder
- #371 ማርያም ተዓቢ: evenly spaced timestamps (every 5s), probably a placeholder
- #375 መሰንቆሁ ለዳዊት: evenly spaced timestamps (every 5s), probably a placeholder
- #376 ማርያም ንጽሕይት: evenly spaced timestamps (every 5s), probably a placeholder
- #379 ኦ ርኅርኅተ ሕሊና: evenly spaced timestamps (every 5s), probably a placeholder
- #380 ምሥራቀ ምሥራቃት: evenly spaced timestamps (every 5s), probably a placeholder
- #381 መሐርኒ ድንግል: evenly spaced timestamps (every 5s), probably a placeholder
- #383 ምስለ ሚካኤል ወገብርኤል: evenly spaced timestamps (every 5s), probably a placeholder
- #384 ጽላት ዘሙሴ ጽላት: evenly spaced timestamps (every 5s), probably a placeholder
- #385 ሰአሊ ለነ: evenly spaced timestamps (every 5s), probably a placeholder
- #386 መሠረተ ሕይወት: evenly spaced timestamps (every 5s), probably a placeholder
- #388 እምነ እምነ: evenly spaced timestamps (every 5s), probably a placeholder
- #389 ክነፈ ርግብ: evenly spaced timestamps (every 5s), probably a placeholder
- #394 እግዝእትነ: evenly spaced timestamps (every 5s), probably a placeholder
- #397 ማርያም ስምኪ ጥዑም: evenly spaced timestamps (every 5s), probably a placeholder
- #398 የአምላክ ቸርነቱ: evenly spaced timestamps (every 10s), probably a placeholder
- #399 ክብረ ቅዱሳን: evenly spaced timestamps (every 5s), probably a placeholder
- #401 ሰአሊ ለነ ቅድስት: evenly spaced timestamps (every 10s), probably a placeholder
- #402 ደስ ይበልሽ (2): evenly spaced timestamps (every 10s), probably a placeholder
- #403 ኪዳነ ምሕረት እመቤት: evenly spaced timestamps (every 10s), probably a placeholder
- #404 ደስ ይበለን በጣም: evenly spaced timestamps (every 10s), probably a placeholder
- #405 ተናገራ እዝራ: evenly spaced timestamps (every 10s), probably a placeholder
- #406 በሰላም ንዒ ንዒ: evenly spaced timestamps (every 10s), probably a placeholder
- #415 ትሕትናሽ ግሩም ነው: evenly spaced timestamps (every 10s), probably a placeholder
- #419 ልዑል ሠምራ: evenly spaced timestamps (every 10s), probably a placeholder
- #421 መንክረ ግርማ: evenly spaced timestamps (every 10s), probably a placeholder
- #425 ሶበሰ ኪዳንኪ: evenly spaced timestamps (every 10s), probably a placeholder

## Two hymns sharing one recording (19)

Fine if it is the same hymn in two categories; check that none is a mistake.

- #86 ወወጽአ በሰላም: same recording as #63 ወወጽሐ በሰላም
- #129 ቃና ዘገሊላ: same recording as #102 ቃና ዘገሊላ
- #150 በቃና ዘገሊላ ቁ.1: same recording as #103 በቃና ዘገሊላ
- #151 እዝራኒ ተናገራ: same recording as #104 ዕዝራኒ ተናገራ
- #156 በክብር ዙፋኑ: same recording as #105 በክብር ዙፋኑ
- #158 በቃና ዘገሊላ ቁ.2: same recording as #106 በቃና ዘገሊላ ማየ
- #162 ካህናት ተንስኡ (Part 2): same recording as #126 ካህናት ተንሥኡ
- #184 ዮሐንስኒ: same recording as #72 ዮሐንስኒ
- #191 ዮሐንስኒ ያጠምቅ: same recording as #97 ዮሐንስኒ ያጠምቅ
- #199 በስመ ዚአከ (Full Version): same recording as #194 በስመ ዚአከ ይትፌስሑ ዮም
- #333 ኀበ ቀራንዮ: same recording as #232 ኀበ ቀራንዮ
- #335 የኃያላን ኃያል: same recording as #37 የኃያላን ኃያል
- #339 ደስ ይበለን: same recording as #154 ደስ ይበለን (አምላክ አለ መሐላችን)
- #383 ምስለ ሚካኤል ወገብርኤል: same recording as #290 ምስለ ሚካኤል ወገብርኤል
- #388 እምነ እምነ: same recording as #343 እምነ እምነ ንኢ
- #396 ሰሎሞን ይቤላ: same recording as #353 ሰሎሞን ይቤላ
- #402 ደስ ይበልሽ (2): same recording as #346 ደስ ይበልሽ
- #414 ከመ ጽጌ ሮማን: same recording as #360 ከመ ጽጌ ሮማን
- #415 ትሕትናሽ ግሩም ነው: same recording as #361 ትሕትናሽ ግሩም

## Genre differs from the collection (8)

The app uses the collection name.

- #35 እስመ አልብነ ረዳኢ: genre "ግእዝ 2" but listed under "ግእዝ 1" (holy_trinity)
- #36 አማን በአማን መንግሥተ ሥላሴ: genre "ግእዝ 2" but listed under "ግእዝ 1" (holy_trinity)
- #37 የኃያላን ኃያል: genre "ግእዝ 2" but listed under "ግእዝ 1" (holy_trinity)
- #38 ዘእምርት ለኪ: genre "ግእዝ 2" but listed under "ግእዝ 1" (holy_trinity)
- #39 አማን በአማን: genre "ግእዝ 2" but listed under "ግእዝ 1" (holy_trinity)
- #40 ዘሰማይ ገብረ: genre "ግእዝ 3" but listed under "ግእዝ 2" (holy_trinity)
- #148 አጅቡት በእልልታ: genre "ግእዝ 2" but listed under "ግእዝ 1" (zemawi_mezmurat)
- #206 በወንጌሉ ያመናችሁ: genre "እዝል" but listed under "ዕዝል / አራራይ" (yemeskel_beal)
