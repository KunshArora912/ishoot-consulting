#!/usr/bin/env python3
"""Download original-resolution image assets from the existing Wix site.

We request the base media path (no /v1/<transform>/ segment), which returns the
original uploaded asset at full resolution. Files land in public/images/ with
clean, semantic names so the Astro site never depends on Wix at runtime.
"""
import concurrent.futures
import os
import sys
import urllib.request

BASE = "https://static.wixstatic.com/media/"
OUT_DIR = os.path.join(os.path.dirname(__file__), "..", "public", "images")
os.makedirs(OUT_DIR, exist_ok=True)

# local_name -> wix media filename (the segment right after /media/, before /v1/)
ASSETS = {
    # --- brand / logos ---
    "logo-dots.jpg": "9467e8_8918b01c41264010919872e62c7a09f3~mv2.jpg",
    "logo-full.jpg": "9467e8_b2652a24ca8b4dd2b9ae49b78194728f~mv2_d_1762_1356_s_2.jpg",

    # --- Jayme gallery (action / coaching / podium) ---
    "jayme-01.jpg": "9467e8_f29be02c703b4c04ba8b5e340d9b4a7c~mv2.jpg",
    "jayme-02.jpg": "9467e8_adc6033afae14ae9b090593ddea8d441~mv2.jpg",
    "jayme-03.jpg": "57c1a3_8723ccd2ddca4a60a95415b6b93aab87~mv2_d_2049_1537_s_2.jpg",
    "jayme-04.jpg": "a2b4d8_f9171c33e97043eaa50a9e278b0a3fa4~mv2.jpg",
    "jayme-05.jpg": "9467e8_77c956bdbb1143dbbe1102c1461f02ea~mv2_d_2029_2706_s_2.jpg",
    "jayme-06.jpg": "57c1a3_e0c32d8c58494dbe83d53c23db3956b3~mv2_d_1536_2048_s_2.jpg",
    "jayme-07.jpg": "9467e8_b0f17ccaa39446958db0018a3c1e126a~mv2.jpg",
    "jayme-08.jpg": "9467e8_2dcc37df2f5f49c6b9c105250bacb281~mv2_d_4032_3024_s_4_2.jpg",
    "jayme-09.jpg": "9467e8_70d53e59417e43c0ae89c4ebc41d342b~mv2_d_2448_3264_s_4_2.jpg",
    "jayme-10.jpg": "9467e8_8bb4e57f58f04e75b0bb0bd916cc7b22~mv2.jpg",
    "jayme-11.jpg": "9467e8_efa60ead787a4082b4efa7c5d3c2c0ea~mv2_d_4032_3024_s_4_2.jpg",
    "jayme-12.jpg": "a2b4d8_ef107b139d934a1392f0d252805a9df2~mv2.jpg",
    "jayme-13.jpg": "9467e8_f6bb9df3e6d24c36aa095380bf279b07~mv2_d_4032_3024_s_4_2.jpg",
    "jayme-14.jpg": "9467e8_564c6f9136d14d8ea4b85adf8bb3b5f5~mv2.jpg",
    "jayme-15.jpg": "9467e8_6c93deec309e4465a08f237659c6f12e~mv2.jpg",
    "jayme-16.jpg": "57c1a3_0c5bad2445964258afb338f57c6500c5~mv2_d_2048_1536_s_2.jpg",

    # --- coaches / team ---
    "coach-jayme.jpg": "a2b4d8_04c82a0c436d4adcba961548e04ad3a5~mv2.jpg",
    "coach-gavin.jpeg": "a2b4d8_5682886742a4465581e81ce089cced48~mv2.jpeg",
    "coach-jason.jpg": "a2b4d8_24d3e0c8a5814c1f9be628bbc983876d~mv2.jpg",
    "coach-torben.jpg": "a2b4d8_2237e2a85c024a7eb7a894f1005e53a9~mv2.jpg",
    "coach-braden.jpg": "a2b4d8_7d22ed6b3d5f467aa05a7c122311fbf7~mv2.jpg",
    "coach-sarah.jpg": "19915b_4f202cdf720947a1a2cfbeb27365ddc4~mv2.jpg",

    # --- services photos ---
    "service-inperson.jpg": "a2b4d8_b0fdddc9231a4ea59ff52a60969151c3~mv2.jpg",
    "service-online.jpg": "a2b4d8_320375830d2749588c3128c939b1b44a~mv2.jpg",
    "service-clinic.jpg": "a2b4d8_3e79cd67bc5c496ab5127bf251b76961~mv2.jpg",
    "service-competition.jpg": "a2b4d8_491b720e2e224998acaffdba3da1998e~mv2.jpg",

    # --- online coaching / ShotAnalyzer / SCATT ---
    "scatt-2.png": "9467e8_f47b6b39dad34ea6b1bb8d457d73a4ed~mv2.png",
    "shotanalyzer-logo.png": "9467e8_13b960af982346869a830b65127b57f4~mv2.png",
    "scatt.jpg": "9467e8_04bae86c0d2c4b94824660f50886c052~mv2.jpg",
    "scatt-supported.png": "9467e8_0be9ddeba52945bf8d29c16f0d72933b~mv2.png",
    "scatt-unsupported.jpg": "9467e8_54309e30dc24485ea3eb956eee9361d2~mv2.jpg",
    "sius.jpg": "9467e8_98d2c23c62064ae986b8e73ae977814c~mv2.jpg",

    # --- store: rifles ---
    "rifle-lg500-itec.webp": "a2b4d8_966d4251fddb416ebd0e3e26e4cdb062~mv2.webp",
    "rifle-lg500-itec-anatomic.jpg": "a2b4d8_0e284fc90598454f8a5a5145bb6cd5d8~mv2.jpg",
    "rifle-lg500-expert.jpg": "a2b4d8_a821bc2434a44ba4be7aa60f7f580ad0~mv2.jpg",
    "rifle-lg500-blacktec.webp": "a2b4d8_2af059d872524c469c35e61986586c61~mv2.webp",
    "rifle-lg500-competition.webp": "a2b4d8_8237e6ba91a94bb58022d78cb9410a13~mv2.webp",
    "rifle-anschutz-9015.jpg": "b3eb06_a8fc60363742483dae6bcbc59abac1d5~mv2_d_5837_1658_s_2.jpg",
    "rifle-9015-precise.jpg": "b3eb06_455d6176e3d844b1ac40a55cb2600303~mv2_d_3962_2666_s_4_2.jpg",
    "rifle-9015-one-basic.jpg": "b3eb06_1d3b851969bd4c9fb23d3cf040e58d89~mv2_d_5734_1389_s_2.jpg",
    "rifle-9015-one-3pos.jpg": "b3eb06_d56606462fc54b118d5d8db09b468574~mv2_d_5736_1260_s_2.jpg",
    "rifle-9015-one-stock.jpg": "b3eb06_0a3b83d595354292aa4e63d6ab7258db~mv2_d_5560_1576_s_2.jpg",

    # --- store: suits ---
    "suit-j-series.jpg": "a2b4d8_e47a1063091c492cba29e1f200e37e93~mv2.jpg",
    "suit-k-series.jpg": "a2b4d8_7289f883b23044f588d44256228c6270~mv2.jpg",

    # --- store: sights ---
    "sight-6834.jpg": "9467e8_1f2d9d2b458a4555a6e7149480b18f35~mv2_d_2256_1592_s_2.jpg",
    "sight-7020.jpg": "9467e8_69aaf93f179942939c2471f8594748a5~mv2_d_2512_1976_s_2.jpg",

    # --- store: gear (TEC-HRO) ---
    "gear-tec-hro-handrest.jpg": "b3eb06_23d9010e19044d94871c5dea4375adf4~mv2.jpg",
    "gear-tec-hro-handrest-2.jpg": "b3eb06_7889de46819645499eda1c1a37401a66~mv2.jpg",
    "gear-tec-hro-rods.jpg": "b3eb06_b2d78230cbe747a8b7ce96ed69f3a091~mv2.jpg",

    # --- brand logos (suits) ---
    "brand-hitex.jpg": "9467e8_ea1d944e7a294918a255f40dd4e6ec85~mv2.jpg",
    "brand-capapie.png": "a2b4d8_470c0dd89d8e4f93bcecb394821a3efb~mv2.png",
    "brand-tapsports.webp": "a2b4d8_257dcf2b0b3a4030ad7d341d147e3ee7~mv2.webp",

    # --- contact ---
    "business-card.jpg": "9467e8_0508d81c6959457ca69ba81ce9027f5b~mv2.jpg",
}

HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
        "(KHTML, like Gecko) Chrome/124.0 Safari/537.36"
    )
}


def fetch(local_name, wix_name):
    url = BASE + wix_name
    dest = os.path.join(OUT_DIR, local_name)
    try:
        req = urllib.request.Request(url, headers=HEADERS)
        with urllib.request.urlopen(req, timeout=60) as resp:
            data = resp.read()
        with open(dest, "wb") as fh:
            fh.write(data)
        return (local_name, len(data), None)
    except Exception as exc:  # noqa: BLE001
        return (local_name, 0, str(exc))


def main():
    ok, failed = 0, []
    with concurrent.futures.ThreadPoolExecutor(max_workers=8) as pool:
        futures = [pool.submit(fetch, ln, wn) for ln, wn in ASSETS.items()]
        for fut in concurrent.futures.as_completed(futures):
            name, size, err = fut.result()
            if err:
                failed.append((name, err))
                print(f"FAIL  {name}: {err}")
            else:
                ok += 1
                print(f"OK    {name}  ({size // 1024} KB)")
    print(f"\nDone. {ok}/{len(ASSETS)} downloaded. {len(failed)} failed.")
    if failed:
        for name, err in failed:
            print(f"  - {name}: {err}")
        sys.exit(1)


if __name__ == "__main__":
    main()
