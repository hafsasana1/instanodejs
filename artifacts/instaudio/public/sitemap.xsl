<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet
  version="1.0"
  xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
  xmlns:sm="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:xhtml="http://www.w3.org/1999/xhtml"
  exclude-result-prefixes="sm xhtml">

  <xsl:output method="html" encoding="UTF-8" indent="yes" doctype-system="about:legacy-compat"/>

  <xsl:template match="/">
    <html lang="en">
      <head>
        <meta charset="UTF-8"/>
        <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
        <meta name="robots" content="noindex, nofollow"/>
        <title>Sitemap — GetReelAudio</title>
        <style>
          *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

          body {
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
            background: #f8fafc;
            color: #1e293b;
            min-height: 100vh;
          }

          /* ── Header ──────────────────────────────────────────────── */
          .site-header {
            background: linear-gradient(135deg, #833AB4 0%, #E1306C 50%, #F77737 100%);
            padding: 36px 24px;
            text-align: center;
          }
          .site-header a {
            display: inline-flex;
            align-items: center;
            gap: 10px;
            text-decoration: none;
          }
          .logo-mark {
            width: 40px;
            height: 40px;
            background: rgba(255,255,255,0.2);
            border-radius: 10px;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            font-size: 20px;
          }
          .site-header h1 {
            font-size: 24px;
            font-weight: 800;
            color: #fff;
            letter-spacing: -0.5px;
          }
          .site-header p {
            margin-top: 8px;
            color: rgba(255,255,255,0.85);
            font-size: 14px;
          }

          /* ── Layout ──────────────────────────────────────────────── */
          .container {
            max-width: 960px;
            margin: 0 auto;
            padding: 40px 24px 60px;
          }

          /* ── Stats bar ───────────────────────────────────────────── */
          .stats {
            display: flex;
            gap: 16px;
            margin-bottom: 32px;
            flex-wrap: wrap;
          }
          .stat-card {
            background: #fff;
            border: 1px solid #e2e8f0;
            border-radius: 12px;
            padding: 16px 22px;
            flex: 1;
            min-width: 130px;
            text-align: center;
          }
          .stat-card .value {
            font-size: 28px;
            font-weight: 800;
            background: linear-gradient(135deg, #833AB4, #E1306C);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
          }
          .stat-card .label {
            font-size: 12px;
            color: #64748b;
            font-weight: 500;
            margin-top: 2px;
            text-transform: uppercase;
            letter-spacing: 0.5px;
          }

          /* ── Search bar ──────────────────────────────────────────── */
          .search-wrap {
            position: relative;
            margin-bottom: 24px;
          }
          .search-wrap svg {
            position: absolute;
            left: 14px;
            top: 50%;
            transform: translateY(-50%);
            color: #94a3b8;
            pointer-events: none;
          }
          #url-search {
            width: 100%;
            padding: 12px 16px 12px 42px;
            border: 1px solid #e2e8f0;
            border-radius: 10px;
            background: #fff;
            font-size: 14px;
            color: #1e293b;
            outline: none;
            transition: border-color 0.15s, box-shadow 0.15s;
          }
          #url-search:focus {
            border-color: #E1306C;
            box-shadow: 0 0 0 3px rgba(225,48,108,0.12);
          }

          /* ── Table ───────────────────────────────────────────────── */
          .table-wrap {
            background: #fff;
            border: 1px solid #e2e8f0;
            border-radius: 14px;
            overflow: hidden;
            box-shadow: 0 1px 3px rgba(0,0,0,0.06);
          }
          table {
            width: 100%;
            border-collapse: collapse;
            font-size: 13.5px;
          }
          thead {
            background: #f1f5f9;
            border-bottom: 1px solid #e2e8f0;
          }
          th {
            padding: 12px 16px;
            text-align: left;
            font-size: 11px;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 0.6px;
            color: #64748b;
            white-space: nowrap;
          }
          tbody tr {
            border-bottom: 1px solid #f1f5f9;
            transition: background 0.1s;
          }
          tbody tr:last-child { border-bottom: none; }
          tbody tr:hover { background: #fafafa; }
          td {
            padding: 11px 16px;
            vertical-align: middle;
            color: #334155;
          }
          td.url-cell {
            max-width: 420px;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
          }
          td.url-cell a {
            color: #E1306C;
            text-decoration: none;
            font-weight: 500;
            font-size: 13px;
          }
          td.url-cell a:hover { text-decoration: underline; }

          /* ── Priority badge ──────────────────────────────────────── */
          .badge {
            display: inline-block;
            padding: 3px 9px;
            border-radius: 99px;
            font-size: 11.5px;
            font-weight: 600;
            letter-spacing: 0.2px;
          }
          .p-high   { background: #dcfce7; color: #166534; }
          .p-med    { background: #fef9c3; color: #713f12; }
          .p-low    { background: #f1f5f9; color: #475569; }

          /* ── Freq pill ───────────────────────────────────────────── */
          .freq {
            display: inline-block;
            padding: 2px 8px;
            border-radius: 6px;
            font-size: 11px;
            font-weight: 600;
            background: #f1f5f9;
            color: #64748b;
            text-transform: capitalize;
          }

          /* ── "no results" ─────────────────────────────────────────── */
          #no-results {
            display: none;
            text-align: center;
            padding: 48px 16px;
            color: #94a3b8;
            font-size: 14px;
          }

          /* ── Footer ──────────────────────────────────────────────── */
          .site-footer {
            text-align: center;
            padding: 24px;
            font-size: 12px;
            color: #94a3b8;
          }
          .site-footer a { color: #E1306C; text-decoration: none; }
          .site-footer a:hover { text-decoration: underline; }

          @media (max-width: 600px) {
            th:nth-child(3), td:nth-child(3),
            th:nth-child(4), td:nth-child(4) { display: none; }
          }
        </style>
      </head>
      <body>

        <!-- Header -->
        <div class="site-header">
          <a href="/">
            <span class="logo-mark">🎵</span>
            <h1>GetReelAudio</h1>
          </a>
          <p>XML Sitemap — indexed pages for search engines</p>
        </div>

        <div class="container">

          <!-- Stats -->
          <div class="stats">
            <div class="stat-card">
              <div class="value"><xsl:value-of select="count(sm:urlset/sm:url)"/></div>
              <div class="label">Total URLs</div>
            </div>
            <div class="stat-card">
              <div class="value">
                <xsl:value-of select="count(sm:urlset/sm:url[sm:priority &gt;= 0.8])"/>
              </div>
              <div class="label">High Priority</div>
            </div>
            <div class="stat-card">
              <div class="value">
                <xsl:value-of select="count(sm:urlset/sm:url[starts-with(sm:loc, 'https://getreelaudio.com/blog')])"/>
              </div>
              <div class="label">Blog Posts</div>
            </div>
            <div class="stat-card">
              <div class="value">12</div>
              <div class="label">Languages</div>
            </div>
          </div>

          <!-- Search -->
          <div class="search-wrap">
            <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
            </svg>
            <input id="url-search" type="search" placeholder="Filter URLs…" autocomplete="off"/>
          </div>

          <!-- Table -->
          <div class="table-wrap">
            <table id="sitemap-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>URL</th>
                  <th>Last Modified</th>
                  <th>Change Freq</th>
                  <th>Priority</th>
                </tr>
              </thead>
              <tbody>
                <xsl:for-each select="sm:urlset/sm:url">
                  <tr>
                    <td style="color:#94a3b8;font-size:12px;width:40px">
                      <xsl:value-of select="position()"/>
                    </td>
                    <td class="url-cell">
                      <a href="{sm:loc}" target="_blank" rel="noopener">
                        <xsl:value-of select="sm:loc"/>
                      </a>
                    </td>
                    <td style="white-space:nowrap;color:#64748b;font-size:12px">
                      <xsl:value-of select="sm:lastmod"/>
                    </td>
                    <td>
                      <span class="freq"><xsl:value-of select="sm:changefreq"/></span>
                    </td>
                    <td>
                      <xsl:variable name="p" select="sm:priority"/>
                      <xsl:choose>
                        <xsl:when test="$p &gt;= 0.8">
                          <span class="badge p-high"><xsl:value-of select="$p"/></span>
                        </xsl:when>
                        <xsl:when test="$p &gt;= 0.5">
                          <span class="badge p-med"><xsl:value-of select="$p"/></span>
                        </xsl:when>
                        <xsl:otherwise>
                          <span class="badge p-low"><xsl:value-of select="$p"/></span>
                        </xsl:otherwise>
                      </xsl:choose>
                    </td>
                  </tr>
                </xsl:for-each>
              </tbody>
            </table>
            <div id="no-results">No URLs match your search.</div>
          </div>
        </div>

        <!-- Footer -->
        <div class="site-footer">
          <a href="/">← Back to GetReelAudio</a>
          &#160;·&#160;
          Generated by <a href="https://www.sitemaps.org" target="_blank" rel="noopener">sitemaps.org</a> protocol
        </div>

        <!-- Filter script -->
        <script>
          var input  = document.getElementById('url-search');
          var rows   = document.querySelectorAll('#sitemap-table tbody tr');
          var noRes  = document.getElementById('no-results');

          input.addEventListener('input', function () {
            var q = this.value.toLowerCase().trim();
            var visible = 0;
            rows.forEach(function (row) {
              var url = row.querySelector('a') ? row.querySelector('a').textContent.toLowerCase() : '';
              var show = !q || url.includes(q);
              row.style.display = show ? '' : 'none';
              if (show) visible++;
            });
            noRes.style.display = (visible === 0) ? 'block' : 'none';
          });
        </script>

      </body>
    </html>
  </xsl:template>

</xsl:stylesheet>
