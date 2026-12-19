LATEXMK ?= latexmk
LATEXMK_FLAGS ?= -pdf -interaction=nonstopmode -halt-on-error -file-line-error
SOURCE := main.tex
BEAMER_AUX := $(addprefix $(basename $(SOURCE)).,nav snm vrb)

.PHONY: all clean distclean

all:
	$(LATEXMK) $(LATEXMK_FLAGS) $(SOURCE)

# Remove auxiliary files, keeping the PDF.
clean:
	$(LATEXMK) -c $(SOURCE)
	$(RM) $(BEAMER_AUX)

# Remove auxiliary files and the generated PDF.
distclean:
	$(LATEXMK) -C $(SOURCE)
	$(RM) $(BEAMER_AUX)
