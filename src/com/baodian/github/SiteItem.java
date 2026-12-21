package com.baodian.github;

import java.util.ArrayList;
import java.util.List;

public class SiteItem {
    public String name;
    public String url;
    public String note;
    public String cat;
    public List<MirrorItem> mirrors = new ArrayList<>();

    public static class MirrorItem {
        public String label;
        public String url;

        public MirrorItem(String label, String url) {
            this.label = label;
            this.url = url;
        }
    }
}
